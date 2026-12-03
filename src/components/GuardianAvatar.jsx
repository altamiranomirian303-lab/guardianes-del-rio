import React from 'react'

const LANG_TO_FILE_KEY = {
  es: { folder: 'international', key: 'spanish' },
  en: { folder: 'international', key: 'english' },
  pt: { folder: 'international', key: 'portuguese' },
  fr: { folder: 'international', key: 'french' },
  de: { folder: 'international', key: 'german' },
  it: { folder: 'international', key: 'italian' },
  kuk: { folder: 'amazonian', key: 'kukama' },
  quw: { folder: 'amazonian', key: 'kichwa' },
  boa: { folder: 'amazonian', key: 'bora' },
  yad: { folder: 'amazonian', key: 'yagua' },
  ura: { folder: 'amazonian', key: 'urarina' },
  myq: { folder: 'amazonian', key: 'matses' },
  acu: { folder: 'amazonian', key: 'achuar' },
  cbt: { folder: 'amazonian', key: 'shawi' },
  agr: { folder: 'amazonian', key: 'awajun' },
}

const APPEARANCE_TO_SUFFIX = {
  femenino: 'female',
  masculino: 'male',
  neutro: 'neutral',
}

export function getAvatarImagePath(lang = 'es', appearance = 'neutro') {
  const entry = LANG_TO_FILE_KEY[lang] || LANG_TO_FILE_KEY.es
  const suffix = APPEARANCE_TO_SUFFIX[appearance] || 'neutral'
  return `/assets/avatars/${entry.folder}/${entry.key}-${suffix}.jpg`
}

/**
 * Avatar fotorrealista del Guardián del Río Nanay.
 * Cambia dinámicamente según el idioma/lengua originaria y el género elegido.
 */
export function GuardianAvatar({
  lang = 'es',
  appearance = 'neutro',
  isSpeaking = false,
  isWaving = false,
  size = 110,
}) {
  const src = getAvatarImagePath(lang, appearance)

  return (
    <div
      className={`guardian-photo-avatar-frame ${isSpeaking ? 'is-speaking' : ''} ${isWaving ? 'is-waving' : ''}`}
      style={{ width: size, height: size }}
    >
      <img
        src={src}
        alt={`Guardián del Río Nanay (${lang} - ${appearance})`}
        className="guardian-photo-avatar-img"
        loading="lazy"
      />
      {isSpeaking && <span className="guardian-speaking-ring" aria-hidden="true" />}
    </div>
  )
}
