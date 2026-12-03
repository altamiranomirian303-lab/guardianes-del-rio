import React from 'react'

/**
 * Avatar humano realista del Guardián del Nanay (Femenino, Masculino, Unisex/Neutro).
 * Mantiene animaciones suaves GPU-aceleradas (respiración natural, saludo y pulso de voz)
 * sin afectar el rendimiento.
 */
export function GuardianAvatar({
  appearance = 'femenino',
  isSpeaking = false,
  isWaving = false,
  emotion = 'happy',
  size = 110,
}) {
  const avatarSrc =
    appearance === 'masculino'
      ? '/avatar-guardian-masculino.jpg'
      : appearance === 'neutro'
      ? '/avatar-guardian-neutro.jpg'
      : '/avatar-guardian-femenino.jpg'

  const label =
    appearance === 'masculino'
      ? 'Guardián del Nanay (Masculino)'
      : appearance === 'neutro'
      ? 'Guardián del Nanay (Unisex / Neutro)'
      : 'Guardiana del Nanay (Femenino)'

  return (
    <div
      className={`guardian-avatar-wrap guardian-photo-frame ${isSpeaking ? 'is-speaking' : ''} ${isWaving ? 'is-waving' : ''} emotion-${emotion}`}
      style={{ width: size, height: size }}
    >
      <img
        src={avatarSrc}
        alt={label}
        className="guardian-photo-img"
        draggable={false}
      />
      {isSpeaking && <span className="guardian-voice-ring" aria-hidden="true" />}
    </div>
  )
}
