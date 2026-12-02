import React from 'react'

/**
 * Ilustraciones vectoriales realistas y ligeras de fauna y flora amazónica de Loreto
 * para reemplazar los espacios de emojis sin afectar el rendimiento.
 */
export function NatureIcon({ type = 'leaf', size = 20 }) {
  const s = { width: size, height: size, display: 'inline-block', flexShrink: 0, verticalAlign: 'middle' }

  switch (type) {
    case 'macaw':
      return (
        <svg viewBox="0 0 32 32" style={s} aria-hidden="true">
          <defs>
            <linearGradient id="macawRed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
          </defs>
          <path d="M6 20 C8 11 16 6 25 8 C23 14 19 19 14 21 L10 28 L7 25 Z" fill="url(#macawRed)" />
          <path d="M13 15 C17 13 22 14 26 11 C23 17 18 20 13 20 Z" fill="#2563EB" />
          <path d="M14 13 C17 12 20 12 23 10 C20 14 17 15 14 15 Z" fill="#FACC15" />
          <circle cx="13" cy="11" r="3" fill="#FEF3C7" />
          <circle cx="13.5" cy="10.8" r="1" fill="#111827" />
          <path d="M10 11 C8 11 7 13 8.5 14.5 C10 14 11 12.5 10 11 Z" fill="#374151" />
        </svg>
      )

    case 'jaguar':
      return (
        <svg viewBox="0 0 32 32" style={s} aria-hidden="true">
          <circle cx="9" cy="9" r="3.5" fill="#D97706" />
          <circle cx="23" cy="9" r="3.5" fill="#D97706" />
          <ellipse cx="16" cy="17" rx="10" ry="9" fill="#F59E0B" />
          <ellipse cx="16" cy="20" rx="5.5" ry="4" fill="#FEF3C7" />
          <circle cx="11.5" cy="14" r="1.2" fill="#78350F" />
          <circle cx="20.5" cy="14" r="1.2" fill="#78350F" />
          <circle cx="16" cy="11.5" r="1.1" fill="#78350F" />
          <circle cx="12.5" cy="16" r="1.4" fill="#15803D" />
          <circle cx="19.5" cy="16" r="1.4" fill="#15803D" />
          <path d="M14 19.5 L18 19.5 L16 22 Z" fill="#451A03" />
        </svg>
      )

    case 'dolphin':
      return (
        <svg viewBox="0 0 32 32" style={s} aria-hidden="true">
          <path d="M4 20 C8 12 18 9 26 14 C28 15 29 17 28 18 C25 18 22 17 19 18 C15 20 11 23 5 24 Z" fill="#F472B6" />
          <path d="M14 12 L16 7 L19 12 Z" fill="#EC4899" />
          <circle cx="23" cy="15.5" r="1" fill="#1E293B" />
          <path d="M4 23 Q16 26 28 23" stroke="#38BDF8" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      )

    case 'turtle':
      return (
        <svg viewBox="0 0 32 32" style={s} aria-hidden="true">
          <ellipse cx="15" cy="17" rx="9" ry="7" fill="#166534" />
          <ellipse cx="15" cy="16.5" rx="6" ry="4.5" fill="#22C55E" opacity="0.65" />
          <circle cx="25.5" cy="16" r="3" fill="#4ADE80" />
          <circle cx="26.5" cy="15.3" r="0.8" fill="#0F172A" />
          <ellipse cx="9" cy="23" rx="2.5" ry="1.5" fill="#4ADE80" />
          <ellipse cx="20" cy="23" rx="2.5" ry="1.5" fill="#4ADE80" />
        </svg>
      )

    case 'flower':
      return (
        <svg viewBox="0 0 32 32" style={s} aria-hidden="true">
          <path d="M16 5 C19 9 19 13 16 16 C13 13 13 9 16 5 Z" fill="#F43F5E" />
          <path d="M27 16 C23 19 19 19 16 16 C19 13 23 13 27 16 Z" fill="#FB7185" />
          <path d="M16 27 C13 23 13 19 16 16 C19 19 19 23 16 27 Z" fill="#E11D48" />
          <path d="M5 16 C9 13 13 13 16 16 C13 19 9 19 5 16 Z" fill="#FB7185" />
          <circle cx="16" cy="16" r="3.5" fill="#FACC15" />
        </svg>
      )

    case 'water':
      return (
        <svg viewBox="0 0 32 32" style={s} aria-hidden="true">
          <defs>
            <linearGradient id="dropCyan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <path d="M16 4 C16 4 7 14.5 7 20.5 C7 25.5 11 29 16 29 C21 29 25 25.5 25 20.5 C25 14.5 16 4 16 4 Z" fill="url(#dropCyan)" />
          <path d="M12 19 C12 22 13.5 24.5 16 25" stroke="#E0F2FE" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
      )

    case 'tree':
      return (
        <svg viewBox="0 0 32 32" style={s} aria-hidden="true">
          <rect x="14" y="19" width="4" height="9" rx="1" fill="#78350F" />
          <circle cx="16" cy="12" r="7" fill="#15803D" />
          <circle cx="11" cy="15" r="5" fill="#16A34A" />
          <circle cx="21" cy="15" r="5" fill="#22C55E" />
        </svg>
      )

    case 'leaf':
    default:
      return (
        <svg viewBox="0 0 32 32" style={s} aria-hidden="true">
          <defs>
            <linearGradient id="leafNat" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <path d="M6 25 C7 13 15 6 26 6 C25 17 18 25 6 25 Z" fill="url(#leafNat)" />
          <path d="M6 25 Q15 16 23 9" stroke="#DCFCE7" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      )
  }
}

