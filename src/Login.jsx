import { useState } from 'react'
import { login } from './data.js'

export default function LoginPage({ onLogin, onBack }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600)) // simulate latency
    if (login(email, password)) {
      onLogin()
    } else {
      setError('Credenciales incorrectas. Verifica tu correo y contraseña.')
    }
    setLoading(false)
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
            <circle cx="26" cy="26" r="26" fill="#1a6b3c" />
            <path d="M26 10 Q32 20 26 30 Q20 20 26 10Z" fill="#fff" opacity=".9"/>
            <path d="M14 34 Q22 28 26 36 Q22 42 14 40Z" fill="#c8870a" opacity=".9"/>
            <path d="M38 34 Q30 28 26 36 Q30 42 38 40Z" fill="#c8870a" opacity=".7"/>
            <circle cx="26" cy="36" r="3" fill="#fff" />
          </svg>
          <div className="login-logo-name">Nanay Vivo</div>
          <div className="login-logo-sub">Sistema de gestión de contenido</div>
        </div>

        <h2>Acceso administrador</h2>
        <p>Solo para el creador de contenido.</p>

        {error && <div className="form-error">⚠ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@nanayvivo.pe"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••"
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: 4, opacity: loading ? .7 : 1 }}
            disabled={loading}
          >
            {loading ? '⏳ Verificando...' : '🔐 Iniciar Sesión'}
          </button>
        </form>

        <div className="login-back">
          <a href="#" onClick={(e) => { e.preventDefault(); onBack() }}>← Volver al sitio público</a>
        </div>
      </div>
    </div>
  )
}

