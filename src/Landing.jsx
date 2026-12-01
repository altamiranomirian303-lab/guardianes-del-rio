import { useState } from 'react'
import { getArticles } from './data.js'

function CategoryBadge({ cat }) {
  const map = { 'Medio Ambiente': 'badge-green', 'Comunidad': 'badge-gold', 'Investigación': 'badge-blue', 'Proyectos': 'badge-green', 'Noticias': 'badge-gold' }
  return <span className={`badge ${map[cat] || 'badge-green'}`}>{cat}</span>
}

function HeroSection({ onViewArticles, onLastReport, latestId }) {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="container">
        <div className="hero-content">
          <div className="hero-label">🔴 EN VIVO · Loreto, Perú · 2026</div>
          <h1>Minería ilegal: el <em>costo oculto</em> de nuestros territorios</h1>
          <p>400,000 personas beben agua contaminada con mercurio. Los ríos mueren. Las comunidades claman justicia. Esta es su historia, documentada.</p>
          <div className="hero-btns">
            <button className="btn btn-primary" onClick={onViewArticles}>📄 Ver Investigaciones</button>
            <button className="btn btn-secondary" onClick={onLastReport}>📰 Leer último informe</button>
          </div>
        </div>
      </div>
      <div className="hero-scroll">
        <span>SCROLL</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="12" height="20" rx="6" />
          <circle cx="8" cy="8" r="2" fill="currentColor">
            <animate attributeName="cy" values="8;14;8" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>
    </section>
  )
}

function StatsSection() {
  const stats = [
    { num: '95,000', label: 'hectáreas afectadas por minería ilegal' },
    { num: '48', label: 'ríos y afluentes contaminados' },
    { num: '400K', label: 'personas en riesgo de intoxicación' },
    { num: '1,200+', label: 'denuncias presentadas' },
  ]
  return (
    <section className="section section-dark" id="cifras">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 className="section-title" style={{ color: '#fff' }}>El problema en cifras</h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>Datos verificados por el IIAP, MINAM y organizaciones internacionales — Actualizado 2026</p>
        </div>
        <div className="stats-grid">
          {stats.map(s => (
            <div className="stat-card" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
        {/* SVG Map */}
        <div className="map-wrap">
          <svg viewBox="0 0 700 380" className="map-svg-wrap" style={{ width: '100%' }}>
            {/* Peru outline simplified */}
            <path d="M120,40 L200,20 L320,30 L420,60 L500,120 L540,200 L520,280 L460,340 L380,360 L280,350 L180,320 L100,260 L80,180 L100,100 Z" fill="#1a4d2e" stroke="#2e9158" strokeWidth="1.5" />
            {/* Loreto region highlight */}
            <path d="M280,80 L380,70 L440,110 L460,170 L440,230 L380,250 L300,240 L260,200 L250,150 Z" fill="#2d7a4a" stroke="#c8870a" strokeWidth="2" strokeDasharray="6,3" />
            {/* River Nanay */}
            <path d="M290,130 Q320,145 350,140 Q380,135 400,155 Q420,170 410,195 Q400,215 380,220" fill="none" stroke="#4fc3f7" strokeWidth="3" strokeLinecap="round" />
            {/* Dots */}
            {[
              { cx: 310, cy: 155, label: 'Cuenca alta del Nanay', color: '#ff5722' },
              { cx: 360, cy: 165, label: 'Zona de mayor impacto', color: '#ff5722' },
              { cx: 395, cy: 210, label: 'Iquitos', color: '#c8870a' },
            ].map((dot, i) => (
              <g key={i}>
                <circle cx={dot.cx} cy={dot.cy} r={i === 2 ? 8 : 10} fill={dot.color} opacity=".85">
                  <animate attributeName="r" values={`${i===2?8:10};${i===2?12:14};${i===2?8:10}`} dur={`${1.5+i*0.3}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values=".85;.5;.85" dur={`${1.5+i*0.3}s`} repeatCount="indefinite" />
                </circle>
                <circle cx={dot.cx} cy={dot.cy} r={i === 2 ? 4 : 5} fill="#fff" />
              </g>
            ))}
            {/* Labels */}
            <text x="420" y="210" fill="#c8870a" fontSize="12" fontWeight="bold">Iquitos</text>
            <text x="250" y="128" fill="#4fc3f7" fontSize="11">Río Nanay</text>
            <text x="320" y="260" fill="rgba(255,255,255,0.5)" fontSize="10">Loreto, Perú</text>
            {/* Legend */}
            <circle cx="30" cy="310" r="6" fill="#ff5722" opacity=".8" />
            <text x="42" y="315" fill="rgba(255,255,255,0.75)" fontSize="11">Zona crítica de minería</text>
            <circle cx="30" cy="332" r="6" fill="#c8870a" opacity=".8" />
            <text x="42" y="337" fill="rgba(255,255,255,0.75)" fontSize="11">Ciudad</text>
            <line x1="20" y1="350" x2="50" y2="350" stroke="#4fc3f7" strokeWidth="2.5" />
            <text x="56" y="355" fill="rgba(255,255,255,0.75)" fontSize="11">Río Nanay</text>
          </svg>
        </div>
      </div>
    </section>
  )
}

function QuienesSomos() {
  return (
    <section className="section" id="nosotros">
      <div className="container">
        <div className="mission-grid">
          <div>
            <h2 className="section-title">Quiénes somos</h2>
            <p className="section-subtitle" style={{ marginBottom: 20 }}>Un equipo de periodistas, investigadores y activistas comprometidos con la verdad</p>
            <p style={{ color: 'var(--text-soft)', lineHeight: 1.8, marginBottom: 16 }}>
              <strong>Nanay Vivo</strong> es una plataforma de periodismo de investigación especializada en la crisis ambiental y humanitaria generada por la minería ilegal en la cuenca del río Nanay, en la región de Loreto, Perú.
            </p>
            <p style={{ color: 'var(--text-soft)', lineHeight: 1.8, marginBottom: 24 }}>
              Nuestro trabajo combina el rigor periodístico con el compromiso con las comunidades afectadas. Creemos que la información es una herramienta de justicia.
            </p>
            <div className="problem-highlight">
              <div className="big-num">79%</div>
              <p style={{ opacity: .85 }}>de los niños evaluados en comunidades del Nanay presentan niveles de mercurio por encima del umbral de riesgo neurológico</p>
            </div>
          </div>
          <div className="mission-img">
            <img src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80" alt="Río Nanay" />
          </div>
        </div>
      </div>
    </section>
  )
}

function MisionSection() {
  return (
    <section className="section section-alt">
      <div className="container section-center">
        <h2 className="section-title">Nuestra misión</h2>
        <p className="section-subtitle">Visibilizar, documentar y denunciar</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px,1fr))', gap: 24, marginTop: 16 }}>
          {[
            { icon: '🔍', title: 'Investigar', desc: 'Documentamos la minería ilegal con evidencia verificada: datos satelitales, análisis químicos y testimonios de primera mano.' },
            { icon: '📢', title: 'Denunciar', desc: 'Publicamos nuestros hallazgos para que las autoridades, la sociedad civil y la comunidad internacional actúen.' },
            { icon: '🤝', title: 'Acompañar', desc: 'Trabajamos junto a las comunidades indígenas, respetando sus voces, sus derechos y sus formas de vida.' },
            { icon: '📚', title: 'Educar', desc: 'Ofrecemos recursos educativos para que ciudadanos y jóvenes comprendan la crisis y participen en su solución.' },
          ].map(m => (
            <div key={m.title} style={{ background: '#fff', borderRadius: 'var(--radius)', padding: 28, boxShadow: 'var(--shadow)', textAlign: 'center' }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{m.icon}</div>
              <h3 style={{ color: 'var(--green-dark)', fontWeight: 700, marginBottom: 8 }}>{m.title}</h3>
              <p style={{ color: 'var(--text-soft)', fontSize: 14, lineHeight: 1.7 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamSection() {
  const team = [
    { name: 'Lucía Rengifo', role: 'Directora editorial', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80' },
    { name: 'Marco Vásquez', role: 'Periodista ambiental', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
    { name: 'Rosa Tangoa', role: 'Corresponsal comunitaria', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80' },
    { name: 'Andrés Coral', role: 'Investigador de datos', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  ]
  return (
    <section className="section">
      <div className="container section-center">
        <h2 className="section-title">Nuestro equipo</h2>
        <p className="section-subtitle">Periodistas y activistas comprometidos con la Amazonía</p>
        <div className="team-grid">
          {team.map(t => (
            <div className="team-card" key={t.name}>
              <img className="team-avatar" src={t.img} alt={t.name} />
              <div className="team-name">{t.name}</div>
              <div className="team-role">{t.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProblemSection() {
  return (
    <section className="section section-alt" id="problema">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <span className="badge badge-red" style={{ marginBottom: 16 }}>⚠ Crisis ambiental</span>
            <h2 className="section-title">El problema</h2>
            <div className="timeline" style={{ marginTop: 24 }}>
              {[
                { date: '2010', title: 'Inicio del boom minero ilegal', body: 'El alza del precio del oro dispara la actividad de dragas en el Nanay.' },
                { date: '2016', title: 'Primeras alertas de salud', body: 'Estudios detectan mercurio en sangre de niños de comunidades ribereñas.' },
                { date: '2020', title: 'Pandemia y expansión', body: 'Durante el COVID-19, la presencia del Estado se reduce y la minería ilegal se expande.' },
                { date: '2024', title: 'Estado de emergencia', body: 'El MINAM declara emergencia ambiental en la cuenca, pero con recursos insuficientes.' },
                { date: '2026', title: 'Crisis humanitaria activa', body: '79% de niños evaluados con mercurio sobre el umbral de riesgo. 400,000 personas afectadas.' },
              ].map(t => (
                <div className="timeline-item" key={t.date}>
                  <div className="timeline-date">{t.date}</div>
                  <div className="timeline-title">{t.title}</div>
                  <div className="timeline-body">{t.body}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="problem-highlight" style={{ marginBottom: 24 }}>
              <div className="big-num">400,000</div>
              <p style={{ opacity: .85, marginTop: 8 }}>personas en riesgo de intoxicación crónica por mercurio en la cuenca del Nanay</p>
            </div>
            <img src="https://images.unsplash.com/photo-1560831815-aa8db6f9dd47?w=700&q=80" alt="Minería ilegal" style={{ borderRadius: 'var(--radius)', width: '100%', height: 240, objectFit: 'cover' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

function BlogSection({ articles, onArticle }) {
  const published = articles.filter(a => a.status === 'publicado')
  return (
    <section className="section" id="blog">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h2 className="section-title">Blog / Noticias</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>Investigaciones, informes y noticias del terreno</p>
          </div>
          <span style={{ fontSize: 14, color: 'var(--text-soft)' }}>{published.length} publicaciones</span>
        </div>
        <div className="cards-grid">
          {published.map(a => (
            <div className="card" key={a.id} onClick={() => onArticle(a.id)}>
              <div className="card-img-wrap">
                <img className="card-img" src={a.image || 'https://images.unsplash.com/photo-1569511166187-97b9b3e8e5e3?w=600&q=70'} alt={a.title} />
              </div>
              <div className="card-body">
                <div className="card-meta">
                  <CategoryBadge cat={a.category} />
                  <span>{new Date(a.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                </div>
                <h3>{a.title}</h3>
                <p>{a.excerpt || a.body?.replace(/<[^>]+>/g, '').slice(0, 120) + '...'}</p>
                <span className="card-link">Leer artículo →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SolucionSection() {
  return (
    <section className="section section-dark" id="solucion">
      <div className="container section-center">
        <h2 className="section-title" style={{ color: '#fff' }}>La solución</h2>
        <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 48 }}>No hay una sola respuesta, pero hay caminos probados</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 24 }}>
          {[
            { icon: '🛡️', title: 'Vigilancia comunitaria', desc: 'Guardabosques indígenas con tecnología satelital han reducido en 70% la actividad minera en zonas bajo su custodia.' },
            { icon: '⚖️', title: 'Marco legal y sanción', desc: 'Tipificación del ecocidio como crimen, reforma del sistema de trazabilidad del oro y fortalecimiento fiscal.' },
            { icon: '🔬', title: 'Remediación ambiental', desc: 'Programas de fitorremediación y biorremediación para recuperar suelos y cuerpos de agua contaminados.' },
            { icon: '🌱', title: 'Economías alternativas', desc: 'Desarrollo del turismo ecológico, pesca sostenible y agroforestería como fuentes de ingreso legales.' },
          ].map(s => (
            <div key={s.title} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 'var(--radius)', padding: 28 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{s.icon}</div>
              <h3 style={{ color: '#fff', fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CoursesSection() {
  const courses = [
    { img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=70', tag: 'Gratuito', title: 'Introducción a la minería ilegal en la Amazonía', meta: '4 módulos · 3h' },
    { img: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?w=600&q=70', tag: 'Gratuito', title: 'Mercurio y salud: lo que debes saber', meta: '5 módulos · 4h' },
    { img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=70', tag: 'Gratuito', title: 'Derechos de los pueblos indígenas amazónicos', meta: '3 módulos · 2h' },
    { img: 'https://images.unsplash.com/photo-1569511166187-97b9b3e8e5e3?w=600&q=70', tag: 'Gratuito', title: 'Periodismo ambiental: herramientas y ética', meta: '6 módulos · 5h' },
  ]
  return (
    <section className="section section-alt" id="aprende">
      <div className="container">
        <div style={{ marginBottom: 40 }}>
          <h2 className="section-title">Aprende</h2>
          <p className="section-subtitle">Cursos gratuitos para comprender y actuar frente a la crisis ambiental</p>
        </div>
        <div className="courses-grid">
          {courses.map(c => (
            <div className="course-card" key={c.title}>
              <img className="course-img" src={c.img} alt={c.title} />
              <div className="course-body">
                <div className="course-tag">{c.tag}</div>
                <div className="course-title">{c.title}</div>
                <div className="course-meta"><span>📚 {c.meta}</span></div>
                <button className="btn btn-outline btn-sm" style={{ marginTop: 12 }}>Ver curso</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })
  const handleSubmit = (e) => { e.preventDefault(); setSent(true) }

  return (
    <section className="section" id="contacto">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Contacto</h2>
            <p>¿Tienes una denuncia, información o quieres colaborar con Nanay Vivo? Escríbenos.</p>
            {[
              { icon: '📧', title: 'Email', body: 'contacto@nanayvivo.pe' },
              { icon: '📍', title: 'Ubicación', body: 'Iquitos, Loreto – Perú' },
              { icon: '🔒', title: 'Canal seguro', body: 'Protegemos tus fuentes. Comunicaciones encriptadas disponibles.' },
            ].map(c => (
              <div className="contact-item" key={c.title}>
                <div className="contact-icon">{c.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{c.title}</div>
                  <div style={{ color: 'var(--text-soft)', fontSize: 14 }}>{c.body}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="contact-form">
            <h3>Envíanos un mensaje</h3>
            {sent
              ? <div style={{ color: 'var(--green)', fontWeight: 700, fontSize: 16, padding: '24px 0' }}>✅ Mensaje enviado. Te responderemos pronto.</div>
              : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Nombre</label>
                    <input required value={form.nombre} onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))} placeholder="Tu nombre completo" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="tu@email.com" />
                  </div>
                  <div className="form-group">
                    <label>Mensaje</label>
                    <textarea rows={5} required value={form.mensaje} onChange={e => setForm(f => ({ ...f, mensaje: e.target.value }))} placeholder="Escribe tu mensaje..." />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Enviar mensaje</button>
                </form>
              )
            }
          </div>
        </div>
      </div>
    </section>
  )
}

function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e) => { e.preventDefault(); if (email) setDone(true) }

  return (
    <section className="section section-dark section-center" id="boletin">
      <div className="container">
        <div style={{ fontSize: 36, marginBottom: 16 }}>📬</div>
        <h2 className="section-title" style={{ color: '#fff' }}>Boletín informativo</h2>
        <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 480, margin: '0 auto 32px' }}>Recibe nuestros informes y noticias directamente en tu correo. Sin spam, solo investigación de calidad.</p>
        {done
          ? <div className="newsletter-success">🎉 ¡Gracias por suscribirte! Te mantendremos informado.</div>
          : (
            <form className="newsletter-form" onSubmit={submit}>
              <input type="email" required placeholder="tu@correo.com" value={email} onChange={e => setEmail(e.target.value)} />
              <button type="submit" className="btn btn-gold">Suscribirme</button>
            </form>
          )
        }
      </div>
    </section>
  )
}

export default function LandingPage({ onArticle, articles }) {
  const published = articles.filter(a => a.status === 'publicado')
  const latestId = published[0]?.id

  return (
    <>
      <HeroSection
        onViewArticles={() => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' })}
        onLastReport={() => latestId && onArticle(latestId)}
        latestId={latestId}
      />
      <QuienesSomos />
      <MisionSection />
      <TeamSection />
      <ProblemSection />
      <StatsSection />
      <BlogSection articles={articles} onArticle={onArticle} />
      <SolucionSection />
      <CoursesSection />
      <ContactSection />
      <NewsletterSection />
    </>
  )
}

