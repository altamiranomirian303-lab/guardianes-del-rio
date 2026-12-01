import React from 'react'

/**
 * Personaje humano animado juvenil, amigable y profesional en tonos verdes, marrones y naturales.
 * Soporta apariencias: 'femenino' | 'masculino' | 'neutro', parpadeo, saludo, gestos de manos,
 * expresiones emocionales y sincronización de boca al hablar.
 */
export function GuardianAvatar({
  appearance = 'neutro',
  isSpeaking = false,
  isWaving = false,
  emotion = 'happy',
  size = 110,
}) {
  const isFem = appearance === 'femenino'
  const isMasc = appearance === 'masculino'

  // Expresiones de cejas y boca
  const eyebrowY = emotion === 'concerned' ? 49 : emotion === 'inspiring' ? 46 : 48
  const mouthPath = isSpeaking
    ? null
    : emotion === 'concerned'
    ? 'M 52 74 Q 60 71 68 74'
    : 'M 50 71 Q 60 79 70 71'

  return (
    <div
      className={`guardian-avatar-wrap ${isSpeaking ? 'is-speaking' : ''} ${isWaving ? 'is-waving' : ''}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 120 128" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="ecoVestGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#14532D" />
          </linearGradient>
          <linearGradient id="earthStrapGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
          <radialGradient id="auraGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(74, 222, 128, 0.35)" />
            <stop offset="100%" stopColor="rgba(74, 222, 128, 0)" />
          </radialGradient>
        </defs>

        {/* Aura natural detrás del guardián */}
        <circle cx="60" cy="64" r="56" fill="url(#auraGlow)" />

        {/* Cabello trasero (largo suave para femenino, medio para neutro) */}
        {isFem && (
          <path
            d="M 28 52 C 24 72, 26 92, 34 100 L 86 100 C 94 92, 96 72, 92 52 C 90 32, 76 22, 60 22 C 44 22, 30 32, 28 52 Z"
            fill="#3B2314"
          />
        )}
        {!isFem && !isMasc && (
          <path
            d="M 30 50 C 28 65, 30 78, 36 84 L 84 84 C 90 78, 92 65, 90 50 C 88 32, 75 23, 60 23 C 45 23, 32 32, 30 50 Z"
            fill="#3F2718"
          />
        )}

        {/* Torso / Vestimenta ambiental verde y marrón */}
        <g className="guardian-body-float">
          {/* Camisa interna tono crema/natural */}
          <path d="M 32 124 C 32 98, 42 90, 60 90 C 78 90, 88 98, 88 124 Z" fill="#F5EFE6" />
          {/* Chaleco de guardián verde bosque */}
          <path
            d="M 30 124 C 31 97, 41 90, 50 90 L 55 112 L 60 124 L 65 112 L 70 90 C 79 90, 89 97, 90 124 Z"
            fill="url(#ecoVestGrad)"
          />
          {/* Correa marrón de explorador/guardián */}
          <path d="M 42 92 L 76 124 L 83 124 L 48 90 Z" fill="url(#earthStrapGrad)" />
          {/* Insignia de hoja verde brillante en el pecho */}
          <circle cx="74" cy="107" r="6" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.5" />
          <path d="M 72 110 C 72 106, 76 103, 78 103 C 78 107, 75 110, 72 110 Z" fill="#15803D" />

          {/* Mano izquierda (saluda o gesticula) */}
          <g className="guardian-hand-wave" style={{ transformOrigin: '30px 104px' }}>
            <path d="M 32 102 C 22 96, 16 86, 17 77" stroke="#166534" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="17" cy="75" r="5.5" fill="#E8B896" />
          </g>

          {/* Mano derecha (gesticula al hablar) */}
          <g className="guardian-hand-gesture" style={{ transformOrigin: '90px 104px' }}>
            <path d="M 88 102 C 96 100, 102 95, 104 89" stroke="#166534" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="104" cy="87" r="5.5" fill="#E8B896" />
          </g>
        </g>

        {/* Cuello */}
        <rect x="53" y="79" width="14" height="14" rx="6" fill="#DDA985" />

        {/* Orejas */}
        <circle cx="34" cy="59" r="5" fill="#E8B896" />
        <circle cx="86" cy="59" r="5" fill="#E8B896" />

        {/* Rostro juvenil */}
        <rect x="35" y="31" width="50" height="54" rx="24" fill="#F2C6A5" />

        {/* Cabello frontal según apariencia */}
        {isMasc && (
          <path
            d="M 34 52 C 33 34, 45 24, 60 24 C 76 24, 87 34, 86 52 C 82 40, 74 36, 62 37 C 50 38, 40 40, 34 52 Z"
            fill="#2E1C11"
          />
        )}
        {isFem && (
          <>
            <path
              d="M 34 52 C 34 33, 46 24, 60 24 C 74 24, 86 33, 86 52 C 78 38, 68 35, 60 39 C 50 35, 42 39, 34 52 Z"
              fill="#3B2314"
            />
            {/* Detalle botánico en el cabello */}
            <path d="M 76 34 C 78 28, 84 26, 87 28 C 85 33, 80 35, 76 34 Z" fill="#22C55E" />
          </>
        )}
        {!isFem && !isMasc && (
          <>
            <path
              d="M 34 51 C 34 32, 46 24, 60 24 C 74 24, 86 32, 86 51 C 79 39, 71 36, 60 37 C 49 36, 41 39, 34 51 Z"
              fill="#3F2718"
            />
            {/* Cinta ambiental verde */}
            <path d="M 36 41 Q 60 35 84 41" stroke="#16A34A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </>
        )}

        {/* Rubor amigable */}
        <ellipse cx="44" cy="64" rx="4.5" ry="2.5" fill="#F48FB1" opacity="0.35" />
        <ellipse cx="76" cy="64" rx="4.5" ry="2.5" fill="#F48FB1" opacity="0.35" />

        {/* Cejas expresivas */}
        <path d={`M 43 ${eyebrowY} Q 48 ${eyebrowY - 2} 53 ${eyebrowY}`} stroke="#2E1C11" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d={`M 67 ${eyebrowY} Q 72 ${eyebrowY - 2} 77 ${eyebrowY}`} stroke="#2E1C11" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        {/* Ojos con parpadeo natural */}
        <g className="guardian-eyes-blink" style={{ transformOrigin: '60px 57px' }}>
          <circle cx="48" cy="57" r="4" fill="#1E293B" />
          <circle cx="49.5" cy="55.5" r="1.4" fill="#FFFFFF" />
          <circle cx="72" cy="57" r="4" fill="#1E293B" />
          <circle cx="73.5" cy="55.5" r="1.4" fill="#FFFFFF" />
        </g>

        {/* Nariz sutil */}
        <path d="M 60 58 L 58.5 64 L 61.5 64" stroke="#C9926E" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />

        {/* Boca (sincronizada al hablar o sonrisa natural) */}
        {isSpeaking ? (
          <ellipse
            cx="60"
            cy="73"
            rx="5.5"
            ry="4"
            fill="#9F1239"
            className="guardian-mouth-talk"
            style={{ transformOrigin: '60px 73px' }}
          />
        ) : (
          <path d={mouthPath} stroke="#7C2D12" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        )}
      </svg>
    </div>
  )
}

