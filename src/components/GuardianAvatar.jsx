import React from 'react'

/**
 * Personaje humano ilustrado de estilo realista con sombreado 3D suave,
 * vestimenta ambiental verde bosque y marrón, parpadeo natural, saludo,
 * gestos de manos y movimiento de boca sincronizado al hablar.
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

  const eyebrowY = emotion === 'concerned' ? 48 : emotion === 'inspiring' ? 45 : 46.5
  const mouthPath = isSpeaking
    ? null
    : emotion === 'concerned'
    ? 'M 53 74 Q 60 71.5 67 74'
    : 'M 51 71.5 Q 60 77.5 69 71.5'

  return (
    <div
      className={`guardian-avatar-wrap ${isSpeaking ? 'is-speaking' : ''} ${isWaving ? 'is-waving' : ''}`}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: isSpeaking ? '2.5px solid #4ADE80' : '2px solid rgba(74, 222, 128, 0.45)',
        boxShadow: isSpeaking
          ? '0 0 22px rgba(74, 222, 128, 0.65), inset 0 0 12px rgba(74, 222, 128, 0.25)'
          : '0 6px 18px rgba(0, 0, 0, 0.35)',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 50% 35%, #14532D 0%, #051A10 100%)',
        transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
      }}
    >
      <svg viewBox="0 0 120 128" width="100%" height="100%" aria-hidden="true">
        <defs>
          <radialGradient id="skinShade" cx="45%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#F5CEB0" />
            <stop offset="68%" stopColor="#E4B18D" />
            <stop offset="100%" stopColor="#C98D67" />
          </radialGradient>
          <linearGradient id="neckShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BA7F5A" />
            <stop offset="100%" stopColor="#DDA580" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3E2517" />
            <stop offset="55%" stopColor="#26150C" />
            <stop offset="100%" stopColor="#1A0E08" />
          </linearGradient>
          <linearGradient id="ecoVestGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16A34A" />
            <stop offset="60%" stopColor="#15803D" />
            <stop offset="100%" stopColor="#0D4724" />
          </linearGradient>
          <linearGradient id="earthStrapGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A16207" />
            <stop offset="100%" stopColor="#5C2D0C" />
          </linearGradient>
          <radialGradient id="auraGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(74, 222, 128, 0.34)" />
            <stop offset="100%" stopColor="rgba(74, 222, 128, 0)" />
          </radialGradient>
        </defs>

        <circle cx="60" cy="64" r="56" fill="url(#auraGlow)" />

        {/* Cabello trasero con volumen natural */}
        {isFem && (
          <path
            d="M 27 50 C 22 72, 24 94, 34 103 L 86 103 C 96 94, 98 72, 93 50 C 90 30, 76 20, 60 20 C 44 20, 30 30, 27 50 Z"
            fill="url(#hairGrad)"
          />
        )}
        {!isFem && !isMasc && (
          <path
            d="M 29 49 C 27 66, 29 79, 36 86 L 84 86 C 91 79, 93 66, 91 49 C 89 31, 75 21, 60 21 C 45 21, 31 31, 29 49 Z"
            fill="url(#hairGrad)"
          />
        )}

        {/* Cuerpo y vestimenta ambiental realista */}
        <g className="guardian-body-float">
          <path d="M 30 124 C 30 97, 42 89, 60 89 C 78 89, 90 97, 90 124 Z" fill="#EFEAE0" />
          {/* Cuello de camisa */}
          <path d="M 48 89 L 56 99 L 60 94 L 64 99 L 72 89" fill="#DDD6C7" />
          {/* Chaleco explorador verde bosque */}
          <path
            d="M 28 124 C 29 96, 40 89, 50 89 L 55 113 L 60 124 L 65 113 L 70 89 C 80 89, 91 96, 92 124 Z"
            fill="url(#ecoVestGrad)"
          />
          {/* Bolsillo del chaleco */}
          <rect x="36" y="106" width="12" height="10" rx="2" fill="#14532D" opacity="0.55" />
          {/* Correa marrón de cuero */}
          <path d="M 42 91 L 76 124 L 83 124 L 48 89 Z" fill="url(#earthStrapGrad)" />
          {/* Insignia botánica */}
          <circle cx="74" cy="107" r="6.5" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.4" />
          <path d="M 71.5 110.5 C 71.5 106, 75.5 103, 78 103 C 78 107.5, 74.5 110.5, 71.5 110.5 Z" fill="#15803D" />

          {/* Mano izquierda */}
          <g className="guardian-hand-wave" style={{ transformOrigin: '30px 104px' }}>
            <path d="M 32 102 C 22 96, 16 86, 17 77" stroke="#166534" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="17" cy="75" r="5.5" fill="url(#skinShade)" />
          </g>

          {/* Mano derecha */}
          <g className="guardian-hand-gesture" style={{ transformOrigin: '90px 104px' }}>
            <path d="M 88 102 C 96 100, 102 95, 104 89" stroke="#166534" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="104" cy="87" r="5.5" fill="url(#skinShade)" />
          </g>
        </g>

        {/* Cuello con sombra anatómica */}
        <rect x="53" y="78" width="14" height="15" rx="6" fill="url(#neckShade)" />

        {/* Orejas con detalle interno */}
        <ellipse cx="34" cy="59" rx="4.5" ry="6.5" fill="#DDA580" />
        <ellipse cx="86" cy="59" rx="4.5" ry="6.5" fill="#DDA580" />

        {/* Rostro humano con contorno natural */}
        <path
          d="M 36 48 C 36 33, 46 28, 60 28 C 74 28, 84 33, 84 48 C 84 67, 75 83, 60 85 C 45 83, 36 67, 36 48 Z"
          fill="url(#skinShade)"
        />

        {/* Cabello frontal realista con reflejos */}
        {isMasc && (
          <>
            <path
              d="M 34 51 C 33 31, 45 22, 60 22 C 76 22, 87 31, 86 51 C 82 39, 73 34, 62 35 C 50 36, 40 39, 34 51 Z"
              fill="url(#hairGrad)"
            />
            <path d="M 46 27 Q 60 24 73 28" stroke="#5C3A26" strokeWidth="2" fill="none" opacity="0.6" strokeLinecap="round" />
          </>
        )}
        {isFem && (
          <>
            <path
              d="M 34 51 C 34 31, 46 22, 60 22 C 74 22, 86 31, 86 51 C 78 36, 68 33, 60 38 C 50 33, 42 37, 34 51 Z"
              fill="url(#hairGrad)"
            />
            <path d="M 45 27 Q 58 24 72 28" stroke="#6B442D" strokeWidth="2" fill="none" opacity="0.55" strokeLinecap="round" />
            <path d="M 75 34 C 77 28, 83 26, 86 28 C 84 33, 79 35, 75 34 Z" fill="#22C55E" />
          </>
        )}
        {!isFem && !isMasc && (
          <>
            <path
              d="M 34 50 C 34 30, 46 22, 60 22 C 74 22, 86 30, 86 50 C 79 38, 71 35, 60 36 C 49 35, 41 38, 34 50 Z"
              fill="url(#hairGrad)"
            />
            <path d="M 36 40 Q 60 34 84 40" stroke="#16A34A" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          </>
        )}

        {/* Cejas expresivas */}
        <path d={`M 42 ${eyebrowY} Q 48 ${eyebrowY - 2.5} 53.5 ${eyebrowY}`} stroke="#26150C" strokeWidth="2.3" fill="none" strokeLinecap="round" />
        <path d={`M 66.5 ${eyebrowY} Q 72 ${eyebrowY - 2.5} 78 ${eyebrowY}`} stroke="#26150C" strokeWidth="2.3" fill="none" strokeLinecap="round" />

        {/* Ojos realistas (esclerótica, iris marrón cálido, pupila y brillo) con parpadeo */}
        <g className="guardian-eyes-blink" style={{ transformOrigin: '60px 56px' }}>
          <ellipse cx="48" cy="56" rx="5.2" ry="3.8" fill="#FFFFFF" />
          <circle cx="48.2" cy="56" r="2.7" fill="#3B2314" />
          <circle cx="48.2" cy="56" r="1.3" fill="#0F172A" />
          <circle cx="49.3" cy="54.8" r="0.9" fill="#FFFFFF" />
          <path d="M 42.5 55 Q 48 51.5 53.5 55" stroke="#1E1109" strokeWidth="1.4" fill="none" />

          <ellipse cx="72" cy="56" rx="5.2" ry="3.8" fill="#FFFFFF" />
          <circle cx="71.8" cy="56" r="2.7" fill="#3B2314" />
          <circle cx="71.8" cy="56" r="1.3" fill="#0F172A" />
          <circle cx="72.9" cy="54.8" r="0.9" fill="#FFFFFF" />
          <path d="M 66.5 55 Q 72 51.5 77.5 55" stroke="#1E1109" strokeWidth="1.4" fill="none" />
        </g>

        {/* Sombra de pómulos y nariz anatómica */}
        <ellipse cx="44" cy="64" rx="4.5" ry="2.2" fill="#E08E79" opacity="0.28" />
        <ellipse cx="76" cy="64" rx="4.5" ry="2.2" fill="#E08E79" opacity="0.28" />
        <path d="M 60 55 L 58.5 63.5 Q 60 65 62 63.5" stroke="#B77952" strokeWidth="1.5" fill="none" strokeLinecap="round" />

        {/* Boca realista */}
        {isSpeaking ? (
          <ellipse
            cx="60"
            cy="73"
            rx="5.5"
            ry="3.8"
            fill="#881337"
            stroke="#B45309"
            strokeWidth="0.8"
            className="guardian-mouth-talk"
            style={{ transformOrigin: '60px 73px' }}
          />
        ) : (
          <path d={mouthPath} stroke="#8A3B2B" strokeWidth="2.3" fill="none" strokeLinecap="round" />
        )}
      </svg>
    </div>
  )
}
