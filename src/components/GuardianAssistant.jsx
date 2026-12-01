import React, { useState, useEffect, useRef } from 'react'
import { GuardianAvatar } from './GuardianAvatar.jsx'
import {
  INTERNATIONAL_LANGUAGES,
  INDIGENOUS_LANGUAGES,
  isIndigenousLanguage,
  getLanguageMeta,
} from '../i18n/translations.js'

const STORAGE_KEY = 'nanay_guardian_prefs_v1'

export function GuardianAssistant({ lang, onChangeLang, t }) {
  const [showWelcome, setShowWelcome] = useState(() => {
    try {
      return !localStorage.getItem(STORAGE_KEY)
    } catch {
      return true
    }
  })

  const [visitorName, setVisitorName] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return saved.name || ''
    } catch {
      return ''
    }
  })

  const [appearance, setAppearance] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      return saved.appearance || 'neutro'
    } catch {
      return 'neutro'
    }
  })

  const [saveConsent, setSaveConsent] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isWaving, setIsWaving] = useState(true)
  const [emotion, setEmotion] = useState('happy')
  const [currentSubtitle, setCurrentSubtitle] = useState('')
  const [awarenessIdx, setAwarenessIdx] = useState(0)
  const [questionInput, setQuestionInput] = useState('')

  const lastSpokenRef = useRef('')
  const audioRef = useRef(null)
  const fallbackTimerRef = useRef(null)

  const g = t.guardian
  const indigenousSelected = isIndigenousLanguage(lang)
  const langMeta = getLanguageMeta(lang)

  // Detener voz al desmontar
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current)
    }
  }, [])

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current)
    setIsSpeaking(false)
    setIsPaused(false)
  }

  const speakText = (text, targetLang = lang, nextEmotion = 'happy') => {
    if (!text) return
    stopSpeech()
    lastSpokenRef.current = text
    setCurrentSubtitle(text)
    setEmotion(nextEmotion)

    if (isMuted) {
      return
    }

    // Si es lengua originaria y tiene grabación auténtica de hablante nativo
    const meta = getLanguageMeta(targetLang)
    if (isIndigenousLanguage(targetLang)) {
      if (meta.nativeAudioUrl) {
        const audio = new Audio(meta.nativeAudioUrl)
        audioRef.current = audio
        setIsSpeaking(true)
        audio.onended = () => setIsSpeaking(false)
        audio.onerror = () => setIsSpeaking(false)
        audio.play().catch(() => setIsSpeaking(false))
      } else {
        // No inventar pronunciación sintética en lenguas originarias sin TTS compatible
        setIsSpeaking(true)
        const duration = Math.min(7000, Math.max(2500, text.length * 45))
        fallbackTimerRef.current = setTimeout(() => setIsSpeaking(false), duration)
      }
      return
    }

    // TTS para idiomas internacionales
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utter = new SpeechSynthesisUtterance(text)
        const ttsCode = meta.ttsLang || 'es-PE'
        utter.lang = ttsCode
        utter.rate = 0.98
        utter.pitch = appearance === 'femenino' ? 1.12 : appearance === 'masculino' ? 0.92 : 1.0

        const voices = window.speechSynthesis.getVoices()
        const shortCode = ttsCode.split('-')[0]
        const matchedVoice =
          voices.find((v) => v.lang.toLowerCase().startsWith(ttsCode.toLowerCase())) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(shortCode))
        if (matchedVoice) utter.voice = matchedVoice

        utter.onstart = () => {
          setIsSpeaking(true)
          setIsPaused(false)
        }
        utter.onend = () => {
          setIsSpeaking(false)
          setIsPaused(false)
        }
        utter.onerror = () => {
          setIsSpeaking(false)
          setIsPaused(false)
        }
        window.speechSynthesis.speak(utter)
      } catch {
        setIsSpeaking(false)
      }
    }
  }

  const handleStartExperience = (e) => {
    e.preventDefault()
    const cleanName = visitorName.trim() || 'Visitante'
    setVisitorName(cleanName)
    if (saveConsent) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ name: cleanName, lang, appearance })
        )
      } catch {
        // Ignorar errores de almacenamiento
      }
    }
    setShowWelcome(false)
    setIsOpen(true)
    setIsWaving(true)
    setTimeout(() => setIsWaving(false), 3200)

    const welcomeMsg = g.greetingTemplate(cleanName)
    speakText(welcomeMsg, lang, 'happy')
  }

  const handlePauseResume = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    if (window.speechSynthesis.speaking) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume()
        setIsPaused(false)
        setIsSpeaking(true)
      } else {
        window.speechSynthesis.pause()
        setIsPaused(true)
        setIsSpeaking(false)
      }
    }
  }

  const handleRepeat = () => {
    const msg = lastSpokenRef.current || g.greetingTemplate(visitorName || 'Visitante')
    speakText(msg, lang, emotion)
  }

  const handleToggleMute = () => {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    if (nextMuted) {
      stopSpeech()
    }
  }

  const handleSectionClick = (sec) => {
    const el = document.getElementById(sec.id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    speakText(sec.speech, lang, 'explaining')
  }

  const handleAwarenessClick = () => {
    const msgs = g.awarenessMessages
    const nextMsg = msgs[awarenessIdx % msgs.length]
    setAwarenessIdx((prev) => prev + 1)
    speakText(nextMsg, lang, 'inspiring')
  }

  const handleAskSubmit = (e) => {
    e.preventDefault()
    const q = questionInput.trim().toLowerCase()
    if (!q) return
    setQuestionInput('')

    let answer = g.awarenessMessages[0]
    let nextEmo = 'explaining'

    if (q.includes('mercurio') || q.includes('contamin') || q.includes('miner') || q.includes('pollut')) {
      answer = g.sections[2]?.speech || answer
      nextEmo = 'concerned'
    } else if (q.includes('mapa') || q.includes('punto') || q.includes('map')) {
      answer = g.sections[2]?.speech || answer
    } else if (q.includes('curso') || q.includes('aprend') || q.includes('course')) {
      answer = g.sections[5]?.speech || answer
    } else if (q.includes('denuncia') || q.includes('volunt') || q.includes('donac') || q.includes('report')) {
      answer = g.sections[6]?.speech || answer
    } else if (q.includes('referente') || q.includes('lider') || q.includes('leader')) {
      answer = g.sections[4]?.speech || answer
    } else if (q.includes('hola') || q.includes('hello') || q.includes('hi')) {
      answer = g.greetingTemplate(visitorName || 'Visitante')
      nextEmo = 'happy'
    }

    speakText(answer, lang, nextEmo)
  }

  const handleQuickLangChange = (newLang) => {
    onChangeLang(newLang)
    setCurrentSubtitle('')
  }

  return (
    <>
      {/* 1. VENTANA DE BIENVENIDA Y PERSONALIZACIÓN */}
      {showWelcome && (
        <div className="guardian-welcome-overlay" role="dialog" aria-modal="true">
          <form className="guardian-welcome-modal" onSubmit={handleStartExperience}>
            <div className="guardian-welcome-top">
              <div className="guardian-welcome-avatar-preview">
                <GuardianAvatar appearance={appearance} isWaving={true} emotion="happy" size={108} />
              </div>
              <div>
                <span className="guardian-welcome-badge">🌿 {g.welcomeModalBadge}</span>
                <h2 className="guardian-welcome-title">{g.welcomeModalTitle}</h2>
                <p className="guardian-welcome-desc">{g.welcomeModalDesc}</p>
              </div>
            </div>

            <div className="guardian-welcome-fields">
              {/* Nombre */}
              <div className="guardian-field">
                <label className="guardian-field-label">{g.nameLabel}</label>
                <input
                  type="text"
                  className="guardian-input"
                  placeholder={g.namePlaceholder}
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  required
                />
              </div>

              {/* Apariencia */}
              <div className="guardian-field">
                <label className="guardian-field-label">{g.appearanceLabel}</label>
                <div className="guardian-appearance-row">
                  {['femenino', 'masculino', 'neutro'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`guardian-app-btn ${appearance === opt ? 'active' : ''}`}
                      onClick={() => setAppearance(opt)}
                    >
                      {g.appearances[opt]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector de Idiomas Internacionales e Indígenas */}
              <div className="guardian-field">
                <label className="guardian-field-label">{g.langLabel}</label>
                <div className="guardian-lang-categories">
                  <div className="guardian-lang-group">
                    <span className="lang-group-title">{g.intlGroup}</span>
                    <div className="lang-pills-wrap">
                      {INTERNATIONAL_LANGUAGES.map((l) => (
                        <button
                          key={l.code}
                          type="button"
                          className={`lang-choice-btn ${lang === l.code ? 'active' : ''}`}
                          onClick={() => onChangeLang(l.code)}
                        >
                          <span>{l.flag}</span>
                          <span>{l.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="guardian-lang-group">
                    <span className="lang-group-title">{g.indigenousGroup}</span>
                    <div className="lang-pills-wrap">
                      {INDIGENOUS_LANGUAGES.map((l) => (
                        <button
                          key={l.code}
                          type="button"
                          className={`lang-choice-btn indigenous ${lang === l.code ? 'active' : ''}`}
                          onClick={() => onChangeLang(l.code)}
                          title={`${l.name} (${l.region})`}
                        >
                          <span>🌿</span>
                          <span>{l.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {indigenousSelected && (
                  <div className="guardian-indigenous-notice">
                    <strong>ℹ️ {langMeta.name} ({langMeta.region}):</strong> {g.indigenousNotice}
                  </div>
                )}
              </div>

              {/* Autorización de guardado */}
              <label className="guardian-consent-row">
                <input
                  type="checkbox"
                  checked={saveConsent}
                  onChange={(e) => setSaveConsent(e.target.checked)}
                />
                <span>{g.saveConsent}</span>
              </label>
            </div>

            <button type="submit" className="guardian-start-btn">
              {g.startBtn}
            </button>
          </form>
        </div>
      )}

      {/* 2. VENTANA FLOTANTE DEL ASISTENTE VIRTUAL */}
      <div className="guardian-floating-root">
        {!isOpen ? (
          <button
            type="button"
            className="guardian-launcher-pill"
            onClick={() => setIsOpen(true)}
            title={g.widgetTitle}
          >
            <GuardianAvatar appearance={appearance} isSpeaking={isSpeaking} isWaving={false} size={52} />
            <div className="launcher-text">
              <strong>{g.widgetTitle}</strong>
              <small>{visitorName ? `Hola, ${visitorName}` : langMeta.name}</small>
            </div>
          </button>
        ) : (
          <div className="guardian-floating-window">
            {/* Cabecera */}
            <div className="guardian-win-header">
              <div className="guardian-win-title-wrap">
                <span className="guardian-status-dot" />
                <div>
                  <strong className="guardian-win-title">{g.widgetTitle}</strong>
                  <span className="guardian-win-lang-tag">{langMeta.flag || '🌿'} {langMeta.name}</span>
                </div>
              </div>
              <div className="guardian-win-head-actions">
                <button
                  type="button"
                  className="guardian-icon-btn"
                  onClick={() => setShowWelcome(true)}
                  title={g.settings}
                >
                  ⚙️
                </button>
                <button
                  type="button"
                  className="guardian-icon-btn"
                  onClick={() => setIsOpen(false)}
                  title="Minimizar"
                >
                  —
                </button>
              </div>
            </div>

            {/* Selector rápido de idioma conectado en vivo con toda la página */}
            <div className="guardian-quick-lang-bar">
              <label htmlFor="guardian-quick-lang" className="quick-lang-lbl">
                🌐 {g.quickLangLabel}
              </label>
              <select
                id="guardian-quick-lang"
                className="quick-lang-select"
                value={lang}
                onChange={(e) => handleQuickLangChange(e.target.value)}
              >
                <optgroup label={g.intlGroup}>
                  {INTERNATIONAL_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.flag} {l.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={g.indigenousGroup}>
                  {INDIGENOUS_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      🌿 {l.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Aviso si es lengua originaria en validación */}
            {indigenousSelected && (
              <div className="guardian-mini-indigenous-alert">
                🌿 <strong>{langMeta.name}:</strong> Traducción nativa en revisión por especialistas. Mostrando idioma puente.
              </div>
            )}

            {/* Escenario del Personaje + Subtítulos */}
            <div className="guardian-stage-row">
              <div className="guardian-avatar-stage">
                <GuardianAvatar
                  appearance={appearance}
                  isSpeaking={isSpeaking}
                  isWaving={isWaving}
                  emotion={emotion}
                  size={104}
                />
              </div>
              <div className="guardian-subtitles-box">
                <p className="guardian-subtitle-text">
                  {currentSubtitle || g.greetingTemplate(visitorName || 'Visitante')}
                </p>
              </div>
            </div>

            {/* Controles de Voz (Reproducir, Pausar, Repetir, Silenciar) */}
            <div className="guardian-voice-controls">
              <button
                type="button"
                className="voice-ctrl-btn"
                onClick={handleRepeat}
                title={g.play}
              >
                ▶ {g.play}
              </button>
              <button
                type="button"
                className="voice-ctrl-btn"
                onClick={handlePauseResume}
                title={g.pause}
              >
                {isPaused ? '▶ Reanudar' : `⏸ ${g.pause}`}
              </button>
              <button
                type="button"
                className="voice-ctrl-btn"
                onClick={handleRepeat}
                title={g.repeat}
              >
                🔁 {g.repeat}
              </button>
              <button
                type="button"
                className={`voice-ctrl-btn ${isMuted ? 'is-muted' : ''}`}
                onClick={handleToggleMute}
                title={isMuted ? g.unmute : g.mute}
              >
                {isMuted ? `🔇 ${g.unmute}` : `🔊 ${g.mute}`}
              </button>
            </div>

            {/* Recorrido por todas las secciones */}
            <div className="guardian-tour-section">
              <span className="guardian-tour-label">{g.tourLabel}</span>
              <div className="guardian-tour-chips">
                {g.sections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    className="guardian-tour-chip"
                    onClick={() => handleSectionClick(sec)}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Botón de Mensaje de Concientización */}
            <button
              type="button"
              className="guardian-awareness-btn"
              onClick={handleAwarenessClick}
            >
              {g.awarenessBtn}
            </button>

            {/* Conversar con el personaje */}
            <form className="guardian-ask-form" onSubmit={handleAskSubmit}>
              <input
                type="text"
                className="guardian-ask-input"
                placeholder={g.askPlaceholder}
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
              />
              <button type="submit" className="guardian-ask-submit">
                {g.sendAsk}
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  )
}

