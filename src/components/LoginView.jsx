import React, { useState } from 'react'
import { NanayConcientizacionLogo } from './LandingView.jsx'
import { getTranslation } from '../i18n/translations.js'

export function LoginView({ onLoginSuccess, onBackToPublic, t: propT }) {
  const t = propT || getTranslation('es')
  const l = t.login
  const [visitorName, setVisitorName] = useState('')
  const [visitorEmail, setVisitorEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [socialLoading, setSocialLoading] = useState(null)
  const [showAdminAccess, setShowAdminAccess] = useState(false)
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [adminError, setAdminError] = useState('')

  // Ingreso directo como visitante
  const handleVisitorSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      const displayName = visitorName.trim() || 'Visitante del Nanay'
      const displayEmail = visitorEmail.trim() || 'visitante@nanayvivo.pe'
      setIsLoading(false)
      onLoginSuccess({
        role: 'visitor',
        name: displayName,
        email: displayEmail,
        provider: 'directo',
      })
    }, 350)
  }

  // Ingreso mediante redes sociales (Google / Facebook)
  const handleSocialLogin = (provider) => {
    setSocialLoading(provider)

    setTimeout(() => {
      const mockName = provider === 'Google' ? 'Usuario Google' : 'Usuario Facebook'
      const mockEmail = provider === 'Google' ? 'usuario@gmail.com' : 'usuario@facebook.com'
      setSocialLoading(null)
      onLoginSuccess({
        role: 'visitor',
        name: mockName,
        email: mockEmail,
        provider,
      })
    }, 450)
  }

  // Acceso administrativo discreto (oculto por defecto para respetar el requerimiento)
  const handleAdminSubmit = (e) => {
    e.preventDefault()
    setAdminError('')
    if (adminEmail.trim().toLowerCase() === 'admin@nanayvivo.pe' && adminPassword === '123456') {
      onLoginSuccess({
        role: 'admin',
        name: 'Administrador Nanay',
        email: 'admin@nanayvivo.pe',
      })
    } else {
      setAdminError('Credenciales incorrectas. Verifique su correo y contraseña.')
    }
  }

  return (
    <div className="login-view-screen">
      <div className="login-auth-card">
        {/* Cabecera con Logotipo de Concientización del Río Nanay */}
        <div className="login-brand-header">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
            <NanayConcientizacionLogo size={58} />
          </div>
          <span className="login-badge-pill">{l.badge}</span>
          <h2 className="login-title">{l.title}</h2>
          <p className="login-subtitle">
            {l.subtitle}
          </p>
        </div>

        {/* Formulario Exclusivo de Visitante */}
        <form onSubmit={handleVisitorSubmit} className="visitor-login-form">
          <div className="form-field-group">
            <label className="form-field-label">{l.nameLabel}</label>
            <input
              type="text"
              className="form-field-input"
              placeholder={l.namePh}
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">{l.emailLabel}</label>
            <input
              type="email"
              className="form-field-input"
              placeholder={l.emailPh}
              value={visitorEmail}
              onChange={(e) => setVisitorEmail(e.target.value)}
            />
          </div>

          {/* Botón Principal: Ingresar */}
          <button
            type="submit"
            className="btn-submit-visitor"
            disabled={isLoading || socialLoading !== null}
          >
            {isLoading ? l.loadingBtn : l.submitBtn}
          </button>
        </form>

        {/* Separador elegante para redes sociales */}
        <div className="social-login-divider">
          <span>{l.orSocial}</span>
        </div>

        {/* Botones de Google y Facebook debajo de ingresar como visitante */}
        <div className="social-buttons-container">
          {/* Botón de Google */}
          <button
            type="button"
            className="btn-social-auth btn-google-auth"
            onClick={() => handleSocialLogin('Google')}
            disabled={isLoading || socialLoading !== null}
          >
            <svg className="social-icon" viewBox="0 0 24 24" width="20" height="20">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{socialLoading === 'Google' ? l.googleConnecting : l.googleBtn}</span>
          </button>

          {/* Botón de Facebook */}
          <button
            type="button"
            className="btn-social-auth btn-facebook-auth"
            onClick={() => handleSocialLogin('Facebook')}
            disabled={isLoading || socialLoading !== null}
          >
            <svg className="social-icon" viewBox="0 0 24 24" width="20" height="20" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span>{socialLoading === 'Facebook' ? l.facebookConnecting : l.facebookBtn}</span>
          </button>
        </div>

        {/* Acceso discreto para administración (solo si se necesita explícitamente) */}
        {showAdminAccess ? (
          <div className="admin-discreet-drawer">
            <h4 style={{ fontSize: '0.88rem', color: '#fff', marginBottom: 10 }}>Acceso de Administrador CMS</h4>
            {adminError && <div className="login-error-alert">{adminError}</div>}
            <form onSubmit={handleAdminSubmit}>
              <input
                type="email"
                placeholder="admin@nanayvivo.pe"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="form-field-input"
                style={{ marginBottom: 8, fontSize: '0.82rem', padding: '8px 12px' }}
              />
              <input
                type="password"
                placeholder="Contraseña"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="form-field-input"
                style={{ marginBottom: 8, fontSize: '0.82rem', padding: '8px 12px' }}
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="submit" className="btn-submit-main" style={{ fontSize: '0.82rem', padding: '8px 12px' }}>
                  Validar Admin
                </button>
                <button
                  type="button"
                  onClick={() => setShowAdminAccess(false)}
                  style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '8px 12px', borderRadius: 8 }}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', marginTop: 18 }}>
            <button
              type="button"
              onClick={() => setShowAdminAccess(true)}
              className="link-discreet-admin"
            >
              ¿Eres administrador del CMS? Acceso aquí
            </button>
          </div>
        )}

        {/* Volver al sitio público */}
        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <button
            type="button"
            onClick={onBackToPublic}
            className="btn-back-public"
          >
            {l.backPublic}
          </button>
        </div>
      </div>
    </div>
  )
}
