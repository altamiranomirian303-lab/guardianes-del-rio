import { useState } from 'react'
import { isLoggedIn } from './data.js'

// SVG icon helper
const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

export function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false)
  const loggedIn = isLoggedIn()

  const nav = (p) => { setPage(p); setOpen(false) }

  return (
    <nav className="navbar">
      <div className="container">
        <a className="nav-logo" href="#" onClick={() => nav('home')}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#1a6b3c" />
            <path d="M16 6 Q20 12 16 18 Q12 12 16 6Z" fill="#fff" opacity=".9"/>
            <path d="M8 20 Q14 16 16 22 Q14 26 8 24Z" fill="#c8870a" opacity=".9"/>
            <path d="M24 20 Q18 16 16 22 Q18 26 24 24Z" fill="#c8870a" opacity=".7"/>
            <circle cx="16" cy="22" r="2" fill="#fff" />
          </svg>
          Nanay Vivo
        </a>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          <a className={`nav-link ${page === 'home' ? 'active' : ''}`} href="#" onClick={() => nav('home')}>Inicio</a>
          <a className="nav-link" href="#" onClick={() => { nav('home'); setTimeout(() => { document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' }) }, 100) }}>Informes</a>
          <a className="nav-link" href="#" onClick={() => { nav('home'); setTimeout(() => { document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' }) }, 100) }}>Sobre el proyecto</a>
          {loggedIn
            ? <a className="nav-link" href="#" onClick={() => nav('dashboard')}>Panel Admin</a>
            : <a className="btn btn-primary btn-sm nav-cta" href="#" onClick={() => nav('login')}>Acceso Admin</a>
          }
        </div>

        <button className="hamburger" aria-label="Menú" onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}

export function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">🌿 Nanay Vivo</div>
            <p className="footer-desc">Plataforma de periodismo de investigación sobre minería ilegal, contaminación por mercurio y derechos de las comunidades amazónicas del río Nanay, Loreto – Perú.</p>
            <div className="social-row">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-btn" title="Facebook">f</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-btn" title="X/Twitter">𝕏</a>
              <a href="https://wa.me/" target="_blank" rel="noreferrer" className="social-btn" title="WhatsApp">W</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Navegación</h4>
            <ul>
              <li><a href="#" onClick={() => setPage('home')}>Inicio</a></li>
              <li><a href="#blog">Informes</a></li>
              <li><a href="#nosotros">Sobre el proyecto</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Temas</h4>
            <ul>
              <li><a href="#">Mercurio y salud</a></li>
              <li><a href="#">Minería ilegal</a></li>
              <li><a href="#">Biodiversidad</a></li>
              <li><a href="#">Comunidades</a></li>
              <li><a href="#">Legislación</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contacto</h4>
            <ul>
              <li><a href="mailto:contacto@nanayvivo.pe">contacto@nanayvivo.pe</a></li>
              <li><a href="#">Iquitos, Loreto – Perú</a></li>
              <li><a href="#">Política de privacidad</a></li>
              <li><a href="#">Términos de uso</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Nanay Vivo. Todos los derechos reservados.</span>
          <span>Hecho con ❤️ desde la Amazonía peruana</span>
        </div>
      </div>
    </footer>
  )
}

