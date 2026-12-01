import React, { useState } from 'react'
import {
  MAP_NODES,
  ACTIVE_PROJECTS,
  COURSES,
} from '../data.js'

import nanayLogoImg from '../assets/logo-rio-nanay.png'

// Componente del Logotipo de Concientización del Río Nanay (imagen sin fondo)
export function NanayConcientizacionLogo({ size = 48, className = '' }) {
  return (
    <div
      className={`logo-concientizacion-badge ${className}`}
      style={{
        height: size,
        width: Math.round(size * 1.34),
        minWidth: Math.round(size * 1.34),
      }}
    >
      <img
        src={nanayLogoImg}
        alt="Logo Concientización Río Nanay - Protejamos nuestra naturaleza"
        className="logo-concientizacion-img"
      />
    </div>
  )
}

// Datos informativos y técnicos para la ventana modal de cada botón de Expediente
const EXPEDIENTES_DATA = {
  'Todos': {
    badge: 'EXPEDIENTE CENTRAL // CLASIFICACIÓN TERRITORIAL',
    code: 'EXP-NANAY-GENERAL',
    title: 'Expediente Central: Compendio de Monitoreo Integral del Río Nanay',
    subtitle: 'Consolidado general de expedientes toxicológicos, biológicos, comunitarios y denuncias fluviales.',
    lead: 'Este expediente recopila la totalidad de las evidencias levantadas en la cuenca del Río Nanay, integrando análisis químicos de metales pesados, registros satelitales de dragado ilegal y testimonios de las 34 comunidades ribereñas.',
    stats: [
      { label: 'Categorías en Monitoreo', val: '6 Ejes Activos' },
      { label: 'Hectáreas Monitoreadas', val: '142,000 ha' },
      { label: 'Población en Vigilancia', val: '400,000 hab' }
    ],
    sections: [
      {
        heading: 'Diagnóstico Integral de la Cuenca',
        content: 'La cuenca presenta una convergencia crítica de delitos ambientales: dragado aurífero mecanizado, vertido descontrolado de mercurio metálico y cianuro, y alteración de los lechos fluviales de aguas negras que abastecen de agua potable a la ciudad de Iquitos.'
      },
      {
        heading: 'Ejes de Intervención Urgente',
        content: '1. Interdicción y clausura inmediata de dragas. 2. Monitoreo toxicológico bimestral en la bocatoma de Sedaloreto. 3. Atención médica prioritaria a madres gestantes y niños de comunidades nativas ribereñas.'
      }
    ],
  },
  'Informe': {
    badge: 'EXPEDIENTE TOXICOLÓGICO // LABORATORIO & SALUD PÚBLICA',
    code: 'EXP-NANAY-TOX-01',
    title: 'Expediente Toxicológico: Análisis de Mercurio, Metales Pesados y Salud Pública',
    subtitle: 'Resultados de laboratorio sobre concentraciones de metilmercurio en agua, peces carnívoros y bioacumulación humana.',
    lead: 'Documento científico que certifica concentraciones de mercurio 12 veces por encima del límite máximo recomendado por la OMS en la cuenca alta y afluente Pintuyacu.',
    stats: [
      { label: 'Nivel Máximo Registrado', val: '12x norma OMS' },
      { label: 'Especímenes Analizados', val: '180 peces' },
      { label: 'Bioacumulación en Niños', val: '79% cuenca alta' }
    ],
    sections: [
      {
        heading: 'Biotransformación en Metilmercurio',
        content: 'El mercurio elemental vertido en las tolvas se asienta en los lodos orgánicos del río. Las bacterias anaerobias lo transforman en metilmercurio, compuesto altamente liposoluble que atraviesa la barrera hematoencefálica humana causando daños neurológicos irreversibles.'
      },
      {
        heading: 'Evidencia en Cadena Trófica Comercial',
        content: 'Las especies comerciales más consumidas en Iquitos (mota, doncella, zúngaro) concentran hasta 1.8 mg/kg de mercurio, triplicando con creces la tolerancia sanitaria recomendada para consumo humano.'
      }
    ],
  },
  'Investigación': {
    badge: 'EXPEDIENTE CIENTÍFICO // BIODIVERSIDAD & ECOLOGÍA ACUÁTICA',
    code: 'EXP-NANAY-BIO-02',
    title: 'Expediente Científico: Estudios de Biodiversidad y Destrucción de Fondos Fluviales',
    subtitle: 'Impacto del dragado mecánico sobre 450 especies de peces y 60 endemismos estrictos del río Nanay.',
    lead: 'Investigación ictiológica de campo desarrollada por especialistas ambientales y biólogos amazónicos del IIAP.',
    stats: [
      { label: 'Especies Endémicas en Riesgo', val: '60 especies' },
      { label: 'Pérdida de Playas de Desove', val: '68% detectada' },
      { label: 'Aumento de Turbidez', val: '+420% en caudal' }
    ],
    sections: [
      {
        heading: 'Destrucción del Hábitat Bentónico',
        content: 'Las bombas de succión de las dragas aspiran y trituran toneladas de arena cuarzosa por hora, sepultando las áreas de anidación y desove de especies ornamentales y de consumo que no existen en ningún otro río del planeta.'
      },
      {
        heading: 'Alteración de la Transparencia y Acidez Natural',
        content: 'Las aguas negras del Nanay dependen de un pH ácido natural (5.2 - 6.0). El lodo removido altera el equilibrio fisicoquímico, impidiendo la fotosíntesis de fitoplancton y provocando anoxia en afluentes menores.'
      }
    ],
  },
  'Noticia': {
    badge: 'EXPEDIENTE DE ALERTAS // CRÓNICAS DE CAMPO & DENUNCIAS',
    code: 'EXP-NANAY-NEWS-03',
    title: 'Expediente de Alertas: Crónicas de Campo y Detección de Dragas Ilegales',
    subtitle: 'Seguimiento de intervenciones policiales, reactivación delictiva y testimonios directos.',
    lead: 'Bitácora periodística y comunitaria sobre las operaciones fluviales ilícitas y las mafias armadas que operan en las cabeceras del Nanay.',
    stats: [
      { label: 'Dragas Identificadas (2026)', val: '58 embarcaciones' },
      { label: 'Operativos de Interdicción', val: '14 ejecutados' },
      { label: 'Reactivación Ilícita', val: '< 72 horas' }
    ],
    sections: [
      {
        heading: 'Modus Operandi en Meandros Ocultos',
        content: 'Las balsas son ensambladas durante la noche en caletas escondidas y camufladas con ramas y follaje. Cuentan con motores modificados y vigilancia armada que intimida a las patrullas comunales indígenas.'
      },
      {
        heading: 'Hostigamiento a Líderes y Reporteros',
        content: 'Los periodistas de investigación y apus indígenas que registran coordenadas y fotografías enfrentan constantes amenazas de muerte, por lo que se tramitan medidas cautelares ante la CIDH.'
      }
    ],
  },
  'Proyectos': {
    badge: 'EXPEDIENTE TERRITORIAL // REMEDIACIÓN & DESARROLLO SOSTENIBLE',
    code: 'EXP-NANAY-PROJ-04',
    title: 'Expediente Territorial: Proyectos de Restauración, Viveros y Filtros Bioarena',
    subtitle: 'Iniciativas técnicas implementadas con las comunidades para descontaminar y proteger fuentes de agua dulce.',
    lead: 'Compendio de proyectos activos respaldados por cooperación internacional y comités comunales para mitigar los efectos del mercurio.',
    stats: [
      { label: 'Filtros Bioarena Activos', val: '420 familias' },
      { label: 'Plántulas Sembradas', val: '85,000 en ribera' },
      { label: 'Vigilantes Ambientales', val: '95 certificados' }
    ],
    sections: [
      {
        heading: 'Sistemas de Filtración Bioarena de Tres Etapas',
        content: 'Filtros domésticos diseñados con carbón activado amazónico y arenas silíceas que reducen hasta un 96% la carga de sedimentos y metales pesados en el agua de consumo de los caseríos ribereños.'
      },
      {
        heading: 'Reforestación de Márgenes Socavadas',
        content: 'Siembra comunitaria de especies fitorremediadoras (capirona, aguaje y ojé) que estabilizan los barrancos debilitados por el dragado y retienen partículas contaminantes.'
      }
    ],
  },
  'Medio Ambiente': {
    badge: 'EXPEDIENTE ECOLÓGICO // CALIDAD DE AGUA & BOSQUE RIBEREÑO',
    code: 'EXP-NANAY-ENV-05',
    title: 'Expediente Ecológico: Calidad de Agua, Afluentes y Protección de Bosques',
    subtitle: 'Monitoreo de parámetros fisicoquímicos en los 400 km del curso fluvial del Río Nanay.',
    lead: 'Registro continuo de oxígeno disuelto, conductividad eléctrica, presencia de hidrocarburos y metales pesados en las subcuencas del Nanay.',
    stats: [
      { label: 'Estaciones de Muestreo', val: '24 estaciones' },
      { label: 'Quebradas Afectadas', val: '18 afluentes' },
      { label: 'Bosque Primario Protegido', val: '2.3M hectáreas' }
    ],
    sections: [
      {
        heading: 'Contaminación Cruzada por Hidrocarburos',
        content: 'Además del mercurio, los motores diésel de las dragas vierten aceite quemado y petróleo directamente al caudal, generando películas oleosas que asfixian los afluentes de donde beben las comunidades.'
      },
      {
        heading: 'Abastecimiento de Agua para Iquitos',
        content: 'El río Nanay provee el 79% del agua cruda captada por la empresa prestadora de servicios de Iquitos. Proteger la cuenca es asegurar la supervivencia hídrica de la capital de Loreto.'
      }
    ],
  },
  'Comunidad': {
    badge: 'EXPEDIENTE COMUNITARIO // DERECHOS INDÍGENAS & RESISTENCIA',
    code: 'EXP-NANAY-COM-06',
    title: 'Expediente Comunitario: Alianza Indígena y Defensa Ribereña de 34 Caseríos',
    subtitle: 'La resistencia pacífica de los pueblos Kukama Kukamiria e Iquito en defensa de sus territorios ancestrales.',
    lead: 'Documentación sobre las asambleas comunales, comités de vigilancia fluvial y demandas de justicia ambiental de los habitantes originarios.',
    stats: [
      { label: 'Comunidades Organizadas', val: '34 pueblos' },
      { label: 'Cuadrillas de Vigilancia', val: '12 cuadrillas' },
      { label: 'Denuncias Formalizadas', val: '126 casos' }
    ],
    sections: [
      {
        heading: 'Vigilancia Fluvial sin Apoyo Estatal',
        content: 'Las comunidades han conformado rondas territoriales voluntarias en canoas para alertar sobre el avance de dragas hacia las zonas de reserva comunal, soportando intimidaciones constantes.'
      },
      {
        heading: 'Exigencia de Bases Militares Permanentes',
        content: 'Los apus exigen al Gobierno Central la presencia permanente de una base de control fluvial en Santa María del Nanay y la dotación de suministros de agua segura a todos los colegios y postas rurales.'
      }
    ],
  }
}

import { getTranslation, isIndigenousLanguage, getLanguageMeta } from '../i18n/translations.js'

export function LandingView({
  articles,
  customBulletins = [],
  onOpenArticle,
  onOpenLogin,
  onOpenDashboard,
  onPublishPublicArticle,
  isLoggedIn,
  visitorUser,
  onLogoutVisitor,
  lang = 'es',
  t: propT,
}) {
  const t = propT || getTranslation(lang)
  const indigenousNoticeActive = isIndigenousLanguage(lang)
  const langMeta = getLanguageMeta(lang)
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [selectedExpedienteModal, setSelectedExpedienteModal] = useState(null)
  const [activeNode, setActiveNode] = useState(MAP_NODES[0])
  const [showMapModal, setShowMapModal] = useState(false)
  const [mapZoom, setMapZoom] = useState(1)
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 })
  const [isDraggingMap, setIsDraggingMap] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [activeZoneFilter, setActiveZoneFilter] = useState('todas')
  const [selectedReferente, setSelectedReferente] = useState(null)
  const [selectedCourseModal, setSelectedCourseModal] = useState(null)
  const [contactSuccess, setContactSuccess] = useState(false)
  const [denunciaNombre, setDenunciaNombre] = useState('')
  const [denunciaCorreo, setDenunciaCorreo] = useState('')
  const [denunciaDetalle, setDenunciaDetalle] = useState('')
  const [showDenunciaModal, setShowDenunciaModal] = useState(false)
  const [denunciaModalTab, setDenunciaModalTab] = useState('articulo')
  const [newArtTitle, setNewArtTitle] = useState('')
  const [newArtCategory, setNewArtCategory] = useState('Noticia')
  const [newArtSummary, setNewArtSummary] = useState('')
  const [newArtImage, setNewArtImage] = useState('/curso-mineria-ilegal.jpg')
  const [articlePublishedMsg, setArticlePublishedMsg] = useState(false)
  const [volName, setVolName] = useState('')
  const [volContact, setVolContact] = useState('')
  const [volArea, setVolArea] = useState('Monitoreo de Aguas')
  const [volunteerJoinedMsg, setVolunteerJoinedMsg] = useState(false)

  const [newsletterSuccess, setNewsletterSuccess] = useState(false)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [showBoletinesModal, setShowBoletinesModal] = useState(false)
  const [boletinesFilter, setBoletinesFilter] = useState('todos')

  const [donationOption, setDonationOption] = useState('S/ 50 · Reforestación Ribereña')
  const [donationMethod, setDonationMethod] = useState('Yape / Plin')
  const [donationDonor, setDonationDonor] = useState('')
  const [donationSuccess, setDonationSuccess] = useState(false)

  const categories = [
    'Todos',
    'Informe',
    'Investigación',
    'Noticia',
    'Proyectos',
    'Medio Ambiente',
    'Comunidad',
  ]

  const publishedArticles = articles.filter(a => a.status === 'Publicado')

  const filteredArticles = selectedCategory === 'Todos'
    ? publishedArticles
    : publishedArticles.filter(a => a.category === selectedCategory)

  const latestArticle = publishedArticles[0]

  // Al presionar cada botón de la sección de expedientes, abre la ventana informativa relacionada
  const handleCategoryButtonClick = (cat) => {
    setSelectedCategory(cat)
    setSelectedExpedienteModal(cat)
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    setContactSuccess(true)
    setNewArtTitle(
      denunciaDetalle.trim().length > 10
        ? `Alerta Ciudadana: ${denunciaDetalle.trim().slice(0, 58)}...`
        : 'Alerta Ciudadana sobre Contaminación en el Río Nanay'
    )
    setNewArtSummary(denunciaDetalle.trim())
    setVolName(denunciaNombre.trim())
    setVolContact(denunciaCorreo.trim())
    setArticlePublishedMsg(false)
    setVolunteerJoinedMsg(false)
    setShowDenunciaModal(true)
    setTimeout(() => setContactSuccess(false), 5000)
    e.target.reset()
    setDenunciaNombre('')
    setDenunciaCorreo('')
    setDenunciaDetalle('')
  }

  const handlePublishPublicArticleSubmit = (e) => {
    e.preventDefault()
    if (!newArtTitle.trim() || !newArtSummary.trim()) return
    const newId = `pub-${Date.now()}`
    const articleObj = {
      id: newId,
      title: newArtTitle.trim(),
      category: newArtCategory,
      author: volName.trim() || 'Reporte Ciudadano Nanay',
      date: new Date().toISOString().slice(0, 10),
      readTime: 4,
      image: newArtImage,
      excerpt: newArtSummary.trim().slice(0, 150),
      content: `${newArtSummary.trim()}\n\nPublicado directamente desde el Canal de Denuncias Ambientales y Red de Vigilancia Ciudadana del Río Nanay.`,
      status: 'Publicado',
    }
    if (onPublishPublicArticle) {
      onPublishPublicArticle(articleObj)
    }
    setArticlePublishedMsg(true)
  }

  const handleVolunteerSubmit = (e) => {
    e.preventDefault()
    if (!volName.trim()) return
    setVolunteerJoinedMsg(true)
  }

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (newsletterEmail) {
      setNewsletterSuccess(true)
      setShowBoletinesModal(true)
      setNewsletterEmail('')
    }
  }

  const handleDonationSubmit = (e) => {
    e.preventDefault()
    setDonationSuccess(true)
    setTimeout(() => setDonationSuccess(false), 6000)
  }

  return (
    <div className="landing-view-wrapper">
      {/* Header con Logotipo y Navegación idéntica a la Imagen de Referencia */}
      <header className="site-navbar">
        <div className="container">
          <div className="navbar-inner">
            <a href="#inicio" className="nav-brand-concientizacion">
              <NanayConcientizacionLogo size={46} />
              <div className="brand-text-block">
                <span className="brand-title-main">
                  {t.brandTitle}
                </span>
                <span className="brand-subtitle-meta">{t.brandSub}</span>
              </div>
            </a>

            <nav className="nav-menu-links">
              <a href="#inicio" className="nav-menu-item active-home">{t.nav.inicio}</a>
              <a href="#informes" className="nav-menu-item">{t.nav.informes}</a>
              <a href="#mapa" className="nav-menu-item">{t.nav.mapa}</a>
              <a href="#problema" className="nav-menu-item">{t.nav.impacto}</a>
              <a href="#nosotros" className="nav-menu-item">{t.nav.concientizacion}</a>
              <a href="#proyectos" className="nav-menu-item">{t.nav.proyectos}</a>
              <a href="#contacto" className="nav-menu-item">{t.nav.denuncias}</a>
            </nav>

            <div className="nav-auth-actions">
              {visitorUser ? (
                <div className="visitor-badge-navbar">
                  <span className="visitor-avatar-dot" />
                  <span className="visitor-name-txt">👋 {visitorUser.name}</span>
                  <button
                    type="button"
                    onClick={onOpenDashboard}
                    className="btn-logout-visitor"
                    style={{ background: '#16A34A', color: '#FFFFFF', borderColor: '#22C55E' }}
                    title={t.publishPortal?.title || 'Publicar boletines y artículos'}
                  >
                    {t.nav.publishBtn}
                  </button>
                  <button
                    type="button"
                    onClick={onLogoutVisitor}
                    className="btn-logout-visitor"
                    title={t.nav.exit}
                  >
                    {t.nav.exit}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="nav-cta-admin nav-cms-pill-btn"
                  onClick={isLoggedIn ? onOpenDashboard : onOpenLogin}
                  title={t.nav.login}
                >
                  <span>{t.nav.login}</span>
                  <span className="nav-chevron">▾</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Aviso de lengua originaria en proceso de traducción comunitaria */}
      {indigenousNoticeActive && (
        <div className="indigenous-global-banner">
          <span>
            🌿 <strong>{langMeta.name} ({langMeta.region}):</strong> {t.guardian.indigenousNotice}
          </span>
        </div>
      )}

      {/* Frame 1: Hero Section a Pantalla Completa — Idéntico a la Imagen de Referencia */}
      <section className="hero-territorial" id="inicio">
        <div className="hero-backdrop-img" />
        <div className="hero-gradient-overlay" />

        <div className="container hero-container-rel">
          <div className="hero-content-grid">
            {/* Columna Izquierda: Titular en blanco con QUÍMICA en celeste, subtítulo, botón único y 3 métricas */}
            <div className="hero-left-column">
              <h1 className="hero-main-title">
                {t.hero.titlePrefix} <span className="word-cyan">{t.hero.titleChem}</span>
                <br />{t.hero.titleRiver}
                <br />{t.hero.titleRest}
              </h1>

              <p className="hero-lead-text">
                {t.hero.lead}
              </p>

              <div className="hero-buttons-row">
                <a href="#informes" className="btn-primary-hero-glow">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  <span>{t.hero.cta}</span>
                </a>
              </div>

              {/* 3 Métricas destacadas en celeste (sin recuadros) */}
              <div className="hero-metrics-grid">
                <div className="hero-metric-card">
                  <span className="hero-metric-val">79%</span>
                  <span className="hero-metric-label">{t.hero.stat1}</span>
                </div>
                <div className="hero-metric-card">
                  <span className="hero-metric-val">12x</span>
                  <span className="hero-metric-label">{t.hero.stat2}</span>
                </div>
                <div className="hero-metric-card">
                  <span className="hero-metric-val">400,000</span>
                  <span className="hero-metric-label">{t.hero.stat3}</span>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta translúcida flotante de Últimas Actualizaciones */}
            <div className="hero-right-column">
              <div className="hero-updates-glass-card">
                <div className="hero-updates-header">
                  <h3 className="hero-updates-title">{t.hero.updatesTitle}</h3>
                </div>

                <div className="hero-updates-list">
                  {/* Actualización 1 */}
                  <div
                    className="hero-update-item"
                    onClick={() => onOpenArticle('1')}
                    title="Clic para leer informe completo"
                  >
                    <span className="hero-update-date">07.08.2022</span>
                    <p className="hero-update-text">
                      Contaminación ambientala problemática sobre el vertido. Ed dragas fluviales t problemática ambiental del rio Nanay.
                    </p>
                  </div>

                  <div className="hero-update-divider" />

                  {/* Actualización 2 con Miniatura Fotográfica del Río */}
                  <div
                    className="hero-update-item item-with-image"
                    onClick={() => onOpenArticle('2')}
                    title="Clic para leer informe completo"
                  >
                    <span className="hero-update-date">07.06.2022</span>
                    <div className="hero-update-thumb-box">
                      <img
                        src="/hero-fondo.jpg"
                        alt="Meandro del río Nanay en la Amazonía"
                        className="hero-update-thumb-img"
                      />
                    </div>
                    <p className="hero-update-text">
                      Contaminación ambientante sobre el vertido de mercurio, 'la problemática ambiental del río Nanay.
                    </p>
                  </div>

                  <div className="hero-update-divider" />

                  {/* Actualización 3 */}
                  <div
                    className="hero-update-item"
                    onClick={() => onOpenArticle('3')}
                    title="Clic para leer informe completo"
                  >
                    <span className="hero-update-date">07.05.2022</span>
                    <p className="hero-update-text">
                      The lungs of the earth, the Amazoniin forest is in great danger. Brawritn.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECCIÓN 1: EXPEDIENTES CIENTÍFICOS Y COMUNITARIOS (Referencia Imagen 1)
          ========================================================================= */}
      <section className="section-wrapper section-expedientes-ref" id="informes">
        {/* Fondo panorámico de selva amazónica */}
        <div className="expedientes-bg-panorama">
          <img
            src="/fondo-investigaciones-clean.jpg"
            alt="Panorámica selva amazónica río Nanay"
            className="expedientes-bg-img"
          />
          <div className="expedientes-bg-overlay" />
          {/* Hojas decorativas en las esquinas inferiores */}
          <div className="leaf-deco leaf-deco-left">
            <svg width="180" height="140" viewBox="0 0 180 140" fill="none">
              <ellipse cx="30" cy="130" rx="120" ry="80" fill="#16A34A" opacity="0.35" />
              <path d="M10 140 C30 80 80 50 150 60 C120 90 70 120 20 140 Z" fill="#15803D" opacity="0.6" />
              <path d="M0 140 C20 100 60 70 130 80 C100 110 50 130 10 140 Z" fill="#166534" opacity="0.5" />
            </svg>
          </div>
          <div className="leaf-deco leaf-deco-right">
            <svg width="180" height="140" viewBox="0 0 180 140" fill="none">
              <ellipse cx="150" cy="130" rx="120" ry="80" fill="#16A34A" opacity="0.35" />
              <path d="M170 140 C150 80 100 50 30 60 C60 90 110 120 160 140 Z" fill="#15803D" opacity="0.6" />
              <path d="M180 140 C160 100 120 70 50 80 C80 110 130 130 170 140 Z" fill="#166534" opacity="0.5" />
            </svg>
          </div>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 5 }}>
          {/* Tarjeta blanca translúcida con efecto cristal */}
          <div className="expedientes-glass-card">
            <div className="glass-card-inner">
              <div className="glass-card-left">
                {/* Pill GUARDIANES DEL RÍO NANAY */}
                <div className="guardianes-pill-v2">
                  <span className="guardianes-pill-leaf">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M6 21C6 21 7 14 12 9C17 4 21 3 21 3C21 3 20 10 15 15C10 20 6 21 6 21Z" fill="#16A34A" />
                      <path d="M6 21C6 21 3 15 3 12" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="guardianes-pill-text">{t.expedientes.pill}</span>
                </div>

                <h2 className="glass-card-heading">
                  {t.expedientes.title1}<br />{t.expedientes.title2}
                </h2>

                <p className="glass-card-subtitle">
                  {t.expedientes.subtitle}
                </p>
              </div>

              {/* Gota de agua con reflejo del río y hojas */}
              <div className="glass-card-drop-wrap">
                <img
                  src="/water-drop-nanay-v2.jpg"
                  alt="Gota de agua con reflejo del río Nanay y hojas verdes"
                  className="glass-card-drop-img"
                />
              </div>
            </div>
          </div>

          {/* Barra de navegación flotante con botones píldora */}
          <div className="expedientes-nav-pills-bar" role="tablist">
            {[
              { id: 'Todos', label: t.expedientes.pills.Todos, icon: '🏠' },
              { id: 'Informe', label: t.expedientes.pills.Informe, icon: '⚠️' },
              { id: 'Investigación', label: t.expedientes.pills['Investigación'], icon: '🔍' },
              { id: 'Noticia', label: t.expedientes.pills.Noticia, icon: '📋' },
              { id: 'Proyectos', label: t.expedientes.pills.Proyectos, icon: '🌱' },
              { id: 'Medio Ambiente', label: t.expedientes.pills['Medio Ambiente'], icon: '🌲' },
              { id: 'Comunidad', label: t.expedientes.pills.Comunidad, icon: '👥' },
            ].map((pill) => {
              const isActive = selectedCategory === pill.id
              return (
                <button
                  key={pill.id}
                  type="button"
                  className={`nav-pill-v2 ${isActive ? 'nav-pill-active' : ''}`}
                  onClick={() => handleCategoryButtonClick(pill.id)}
                  title={`Ver: ${pill.label}`}
                >
                  <span className="nav-pill-icon">{pill.icon}</span>
                  <span className="nav-pill-label">{pill.label}</span>
                </button>
              )
            })}
          </div>
        </div>
        {/* Haz de luz de horizonte entre Secciones */}
        <div className="horizon-light-beam" />
      </section>

      {/* =========================================================================
          SECCIÓN: NUESTRO TERRITORIO - MAPA DE PUNTOS CRÍTICOS (Referencia Imagen)
          ========================================================================= */}
      <section className="section-wrapper section-mapa-ref" id="mapa">
        <div className="container">
          <div className="territorio-main-grid">
            {/* Columna Izquierda: Información, Botón de Acción e Indicadores */}
            <div className="territorio-left-col">
              <div className="territorio-pill">
                <span className="pill-pin-ico">📍</span>
                <span>{t.mapa.pill}</span>
              </div>

              <h2 className="territorio-heading">
                {t.mapa.title1}
                <br />
                <span className="text-lime-neon">{t.mapa.title2}</span>
              </h2>

              <p className="territorio-description">
                {t.mapa.subtitle}
              </p>

              <div className="territorio-actions">
                <button
                  type="button"
                  className="btn-ver-mapa-interactivo"
                  onClick={() => setShowMapModal(true)}
                >
                  <span className="btn-book-ico">📖</span>
                  <span>{t.mapa.cta}</span>
                  <span className="btn-arrow-ico">→</span>
                </button>
              </div>

              <div className="territorio-features-row">
                <div className="feature-pill-item">
                  <span className="feat-ico">💧</span>
                  <span>{t.mapa.feat1}</span>
                </div>
                <span className="feat-separator">|</span>
                <div className="feature-pill-item">
                  <span className="feat-ico">🍃</span>
                  <span>{t.mapa.feat2}</span>
                </div>
                <span className="feat-separator">|</span>
                <div className="feature-pill-item">
                  <span className="feat-ico">🌐</span>
                  <span>{t.mapa.feat3}</span>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta Satelital con Borde Neón Cian, Zoom y Pines Interactivos */}
            <div className="territorio-right-col">
              <div
                className={`territorio-map-box ${mapZoom > 1 ? 'is-zoomed' : ''} ${isDraggingMap ? 'is-dragging' : ''}`}
                onMouseDown={(e) => {
                  if (mapZoom <= 1) return
                  if (e.target.closest('button')) return
                  setIsDraggingMap(true)
                  setDragStart({ x: e.clientX - mapPan.x, y: e.clientY - mapPan.y })
                }}
                onMouseMove={(e) => {
                  if (!isDraggingMap || mapZoom <= 1) return
                  const maxOffset = (mapZoom - 1) * 180
                  const nextX = Math.max(-maxOffset, Math.min(maxOffset, e.clientX - dragStart.x))
                  const nextY = Math.max(-maxOffset, Math.min(maxOffset, e.clientY - dragStart.y))
                  setMapPan({ x: nextX, y: nextY })
                }}
                onMouseUp={() => setIsDraggingMap(false)}
                onMouseLeave={() => setIsDraggingMap(false)}
              >
                {/* Contenedor con Zoom y Paneo */}
                <div
                  className="map-zoom-viewport"
                  style={{
                    transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom})`,
                    transition: isDraggingMap ? 'none' : 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <img
                    src="/mapa-satelital-nuevo.jpg"
                    alt="Vista satelital del río Nanay con puntos críticos, de riesgo y seguridad"
                    className="territorio-map-img"
                    draggable={false}
                  />

                  {/* Etiqueta flotante del Río Nanay */}
                  <div className="map-river-label">{t.mapa.riverLabel}</div>

                  {/* Pines Interactivos por Zona (Crítica, Riesgo, Segura) */}
                  <div className="map-pins-layer">
                    {MAP_NODES.filter(
                      (node) => activeZoneFilter === 'todas' || node.zoneType === activeZoneFilter
                    ).map((node) => {
                      const zoneClass =
                        node.zoneType === 'critica'
                          ? 'zone-critica'
                          : node.zoneType === 'riesgo'
                          ? 'zone-riesgo'
                          : 'zone-segura'
                      const markerSymbol =
                        node.zoneType === 'critica' ? '!' : node.zoneType === 'riesgo' ? '⚠' : '✓'

                      return (
                        <button
                          key={node.id}
                          type="button"
                          className={`map-pin-btn ${zoneClass} ${activeNode.id === node.id ? 'is-selected' : ''}`}
                          style={{ left: node.x, top: node.y }}
                          onClick={(e) => {
                            e.stopPropagation()
                            setActiveNode(node)
                            setShowMapModal(true)
                          }}
                          title={`${node.number}. ${node.name} — ${node.zoneLabel}`}
                        >
                          <span className="pin-pulse"></span>
                          <span className="pin-marker">
                            <span className="pin-symbol">{markerSymbol}</span>
                          </span>
                          <span className="pin-tooltip">
                            <strong>{node.number}. {node.name}</strong>
                            <small>{node.zoneLabel} · Clic para ver el porqué</small>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Controles de Zoom en la esquina superior izquierda */}
                <div className="map-zoom-capsule">
                  <button
                    type="button"
                    className="zoom-btn"
                    title="Acercar mapa (+)"
                    onClick={() => setMapZoom((prev) => Math.min(2.75, Number((prev + 0.35).toFixed(2))))}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="zoom-btn"
                    title="Alejar mapa (−)"
                    onClick={() => {
                      setMapZoom((prev) => {
                        const next = Math.max(1, Number((prev - 0.35).toFixed(2)))
                        if (next <= 1) setMapPan({ x: 0, y: 0 })
                        return next
                      })
                    }}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    className="zoom-btn zoom-reset-btn"
                    title="Restablecer zoom"
                    onClick={() => {
                      setMapZoom(1)
                      setMapPan({ x: 0, y: 0 })
                      setActiveZoneFilter('todas')
                    }}
                  >
                    ⟳
                  </button>
                </div>

                {/* Indicador de Zoom actual */}
                <div className="map-zoom-badge">
                  🔍 {Math.round(mapZoom * 100)}% {mapZoom > 1 ? t.mapa.dragHint : ''}
                </div>

                {/* Leyenda Interactiva en la esquina superior derecha */}
                <div className="map-legend-capsule">
                  <button
                    type="button"
                    className={`legend-row legend-filter-btn ${activeZoneFilter === 'critica' ? 'active' : ''}`}
                    onClick={() =>
                      setActiveZoneFilter((prev) => (prev === 'critica' ? 'todas' : 'critica'))
                    }
                    title={t.mapa.legendCritical}
                  >
                    <span className="legend-dot dot-red"></span>
                    <span className="legend-lbl">{t.mapa.legendCritical}</span>
                  </button>
                  <button
                    type="button"
                    className={`legend-row legend-filter-btn ${activeZoneFilter === 'riesgo' ? 'active' : ''}`}
                    onClick={() =>
                      setActiveZoneFilter((prev) => (prev === 'riesgo' ? 'todas' : 'riesgo'))
                    }
                    title={t.mapa.legendRisk}
                  >
                    <span className="legend-dot dot-yellow"></span>
                    <span className="legend-lbl">{t.mapa.legendRisk}</span>
                  </button>
                  <button
                    type="button"
                    className={`legend-row legend-filter-btn ${activeZoneFilter === 'segura' ? 'active' : ''}`}
                    onClick={() =>
                      setActiveZoneFilter((prev) => (prev === 'segura' ? 'todas' : 'segura'))
                    }
                    title={t.mapa.legendSafe}
                  >
                    <span className="legend-dot dot-green"></span>
                    <span className="legend-lbl">{t.mapa.legendSafe}</span>
                  </button>
                  {activeZoneFilter !== 'todas' && (
                    <button
                      type="button"
                      className="legend-clear-btn"
                      onClick={() => setActiveZoneFilter('todas')}
                    >
                      {t.mapa.legendAll}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Modal / Ventana Explicativa de Cada Punto del Río Nanay */}
          {showMapModal && (
            <div className="map-modal-overlay" onClick={() => setShowMapModal(false)}>
              <div className="map-modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="map-modal-header">
                  <div className="modal-title-wrap">
                    <span className="modal-pill-tag">🛰️ MONITOREO DEL RÍO NANAY · ANÁLISIS POR PUNTO</span>
                    <h3 className="modal-main-title">
                      {activeNode.number}. {activeNode.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="btn-modal-close"
                    onClick={() => setShowMapModal(false)}
                    title="Cerrar ventana"
                  >
                    ✕
                  </button>
                </div>

                <div className="map-modal-content-grid">
                  {/* Tarjeta de Inspección del Punto Activo */}
                  <div className="map-node-card-detail in-modal">
                    <div className="node-threat-header">
                      <span
                        className={`node-threat-alert-pill zone-badge-${activeNode.zoneType || 'critica'}`}
                      >
                        {activeNode.zoneType === 'critica'
                          ? '🔴'
                          : activeNode.zoneType === 'riesgo'
                          ? '🟡'
                          : '🟢'}{' '}
                        {activeNode.status || activeNode.zoneLabel}
                      </span>
                    </div>

                    {/* Ventana / Recuadro principal: ¿Por qué ocurre esto aquí? */}
                    <div className={`node-why-box zone-why-${activeNode.zoneType || 'critica'}`}>
                      <div className="why-box-title">
                        💡 ¿Por qué esta zona es {activeNode.zoneLabel?.toLowerCase()}?
                      </div>
                      <p className="why-box-text">{activeNode.whyReason || activeNode.description}</p>
                    </div>

                    {/* Cuadro de concentración química */}
                    <div className="node-mercury-result-box">
                      <div className="flask-icon-circle">
                        <span>🧪</span>
                      </div>
                      <div>
                        <div className="mercury-box-label">CONCENTRACIÓN DE MERCURIO REGISTRADA</div>
                        <div className="mercury-box-value">{activeNode.mercuryLevel}</div>
                      </div>
                    </div>

                    {/* Coordenadas GPS */}
                    <div className="node-meta-field">
                      <span className="field-icon">📍</span>
                      <div>
                        <span className="field-title">COORDENADAS GPS DEL PUNTO DE MUESTREO</span>
                        <div className="field-data-text">{activeNode.coordinates}</div>
                      </div>
                    </div>

                    {/* Comunidades afectadas */}
                    <div className="node-meta-field">
                      <span className="field-icon">👥</span>
                      <div>
                        <span className="field-title">COMUNIDADES Y ÁREA VINCULADA</span>
                        <div className="field-data-text">{activeNode.communities}</div>
                      </div>
                    </div>

                    <p className="node-description-paragraph">
                      {activeNode.description}
                    </p>

                    {/* Selector de todos los puntos (Críticos, Riesgo, Seguridad) */}
                    <div className="node-switcher-row">
                      {MAP_NODES.map((node) => (
                        <button
                          key={node.id}
                          type="button"
                          className={`node-pill-btn ${activeNode.id === node.id ? 'active' : ''}`}
                          onClick={() => setActiveNode(node)}
                          title={`${node.name} (${node.zoneLabel})`}
                        >
                          <span
                            className={`node-dot-mini dot-${node.zoneType || 'critica'}`}
                          ></span>
                          Punto {node.number}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 4 Indicadores estadísticos globales dentro del modal */}
                  <div className="map-modal-stats-column">
                    <h4 className="modal-stats-title">Métricas de Afectación de la Cuenca</h4>
                    <div className="map-stat-card-ref">
                      <div className="stat-card-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D4A373" strokeWidth="2">
                          <path d="M2 18h20M5 18l2-8h10l2 8M9 10l1-5h4l1 5M7 14h10" />
                        </svg>
                      </div>
                      <div className="stat-card-data">
                        <span className="stat-digit">142,000 ha</span>
                        <span className="stat-text">Alteración de sedimentos y dragado ilegal</span>
                      </div>
                    </div>

                    <div className="map-stat-card-ref">
                      <div className="stat-card-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
                          <path d="M2 6c4-2 6 2 10 0s6-2 10 0M2 12c4-2 6 2 10 0s6-2 10 0M2 18c4-2 6 2 10 0s6-2 10 0" />
                        </svg>
                      </div>
                      <div className="stat-card-data">
                        <span className="stat-digit">18 Quebradas</span>
                        <span className="stat-text">Vertido de hidrocarburos y relaves</span>
                      </div>
                    </div>

                    <div className="map-stat-card-ref">
                      <div className="stat-card-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      </div>
                      <div className="stat-card-data">
                        <span className="stat-digit">34 Pueblos</span>
                        <span className="stat-text">Comunidades ribereñas que exigen agua pura</span>
                      </div>
                    </div>

                    <div className="map-stat-card-ref">
                      <div className="stat-card-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="12" y1="18" x2="12" y2="12" />
                          <polyline points="9 15 12 12 15 15" />
                        </svg>
                      </div>
                      <div className="stat-card-data">
                        <span className="stat-digit">126 Expedientes</span>
                        <span className="stat-text">Denuncias ambientales formalizadas</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECCIÓN 3: EVIDENCIA & CONCIENTIZACIÓN (Referencia Imagen 3)
          ========================================================================= */}
      <section className="section-wrapper section-evidencia-ref" id="problema">
        {/* Fondo dividido de la selva amazónica (Impacto vs. Defensa) */}
        <div className="evidencia-split-backdrop" aria-hidden="true">
          <div className="evidencia-split-tint-left" />
          <div className="evidencia-split-tint-right" />
          <div className="evidencia-split-center-line" />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div className="evidencia-ref-header">
            <div className="evidencia-badge-line">
              <span className="evidencia-badge-pill">{t.evidencia.pill}</span>
            </div>
            <h2 className="evidencia-title-main">
              {t.evidencia.title1}{' '}
              <span className="text-forest-green">{t.evidencia.title2}</span>{' '}
              <span className="title-leaf-icon">🍃</span>
            </h2>
            <p className="evidencia-subtitle-lead">
              {t.evidencia.subtitle}
            </p>
          </div>

          <div className="evidencia-two-cards-grid">
            {/* Tarjeta 1: El Envenenamiento Químico del Agua */}
            <div className="evidencia-card card-problema-rojo">
              <div className="evidencia-card-top-row">
                <div className="evidencia-stat-huge">79%</div>
                <div className="evidencia-icon-badge badge-rojo">
                  <span className="badge-ico">🧪</span>
                  <span className="badge-warn-sub">⚠️</span>
                </div>
                <div className="evidencia-thumb-box">
                  <img
                    src="/thumb-draga-sunset.jpg"
                    alt="Draga fluvial operando al atardecer en el río Nanay"
                    className="evidencia-thumb-img"
                  />
                </div>
              </div>

              <h3 className="evidencia-card-heading">
                {t.evidencia.card1Title1} <span className="text-red-accent">{t.evidencia.card1TitleAccent}</span> {t.evidencia.card1Title2}
              </h3>

              <p className="evidencia-card-body-text">
                {t.evidencia.card1Text}
              </p>
            </div>

            {/* Tarjeta 2: Concientización y Ciencia Comunitaria */}
            <div className="evidencia-card card-solucion-verde">
              <div className="evidencia-card-top-row">
                <div className="evidencia-stat-huge">100%</div>
                <div className="evidencia-icon-badge badge-verde">
                  <span className="badge-ico">👥</span>
                  <span className="badge-leaf-sub">🍃</span>
                </div>
                <div className="evidencia-thumb-box">
                  <img
                    src="/thumb-rio-verde.jpg"
                    alt="Río Nanay serpenteando en la selva amazónica"
                    className="evidencia-thumb-img"
                  />
                </div>
              </div>

              <h3 className="evidencia-card-heading">
                {t.evidencia.card2Title1} <span className="text-green-accent">{t.evidencia.card2TitleAccent}</span>
              </h3>

              <p className="evidencia-card-body-text">
                {t.evidencia.card2Text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECCIÓN 4: DEFENSA DEL TERRITORIO — Referentes Ambientales (Referencia Imagen 4)
          ========================================================================= */}
      <section className="section-wrapper section-referentes-ref" id="nosotros">
        <div className="container">
          <div className="referentes-ref-header">
            <span className="referentes-badge-pill">{t.referentes.pill}</span>
            <h2 className="referentes-title-main">
              {t.referentes.title1} <span className="text-lime-green">{t.referentes.title2}</span>{' '}
              <span className="leaf-decor">🍃</span>
            </h2>
            <p className="referentes-subtitle-lead">
              {t.referentes.subtitle}
            </p>
          </div>

          <div className="referentes-five-cards-grid">
            {[
              {
                id: 'tarcila',
                name: 'Tarcila Zea Rivera',
                country: 'Perú',
                flag: '🇵🇪',
                image: '/ref-tarcila.jpg',
                shortDesc: 'Defensora de los derechos de los pueblos indígenas y directora de CHIRAPAQ.',
                history: 'Nacida en la comunidad quechua de San Francisco de Pujas (Ayacucho), enfrentó desde joven la discriminación por ser mujer indígena. Se formó en periodismo en la Universidad Nacional Mayor de San Marcos y dedicó su vida a abrir espacios de voz, cultura y liderazgo para las mujeres y pueblos originarios del Perú.',
                achievements: 'Fundó y dirige CHIRAPAQ (Centro de Culturas Indígenas del Perú), impulsó el Enlace Continental de Mujeres Indígenas de las Américas (ECMIA) y llevó la defensa de los derechos territoriales y ambientales ante la ONU, siendo reconocida internacionalmente como referente de gobernanza indígena.',
                motivation: 'Su convicción profunda de que la vida de los pueblos indígenas es inseparable de la salud de los bosques y los ríos: proteger el territorio amazónico y andino significa resguardar el agua limpia, la medicina ancestral y el futuro de las nuevas generaciones frente al extractivismo.',
              },
              {
                id: 'nemonte',
                name: 'Nemonte Nenquimo',
                country: 'Ecuador',
                flag: '🍃 🇪🇨',
                image: '/ref-nemonte.jpg',
                shortDesc: 'Líder waorani que impulsó la protección del territorio amazónico frente a la explotación petrolera.',
                history: 'Creció en la comunidad waorani de Nemompare, en la Amazonía ecuatoriana, aprendiendo de sus abuelos el respeto sagrado por la selva viva. Cofundó Ceibo Alliance y se convirtió en la primera mujer presidenta del Consejo de Coordinación de la Nacionalidad Waorani de Pastaza (CONCONAWEP).',
                achievements: 'En 2019 lideró una demanda judicial histórica que protegió más de 200,000 hectáreas de selva primaria waorani de la subasta petrolera. Gracias a ello ganó el Premio Medioambiental Goldman 2020 y fue elegida entre las 100 personas más influyentes del mundo por la revista Time.',
                motivation: 'El amor por los ríos cristalinos donde aprendió a nadar y pescar con su pueblo, y la urgencia de frenar los derrames petroleros y la contaminación química que destruyen la selva y la vida de las comunidades amazónicas.',
              },
              {
                id: 'hindou',
                name: 'Hindou Oumarou Ibrahim',
                country: 'Chad',
                flag: '🇹🇩',
                image: '/ref-hindou.jpg',
                shortDesc: 'Defensora de los pueblos indígenas y del medio ambiente, fundadora de AFPAT.',
                history: 'Perteneciente al pueblo pastoralista Mbororo de Chad, creció viendo cómo las sequías extremas y el retroceso del Lago Chad transformaban la vida de su comunidad. A los 16 años fundó la Asociación de Mujeres y Pueblos Autóctonos de Chad (AFPAT) para defender la naturaleza y los derechos de las mujeres.',
                achievements: 'Integró el conocimiento ancestral indígena con mapas participativos en 3D y tecnología satelital para resolver conflictos por el agua y proteger ecosistemas vulnerables. Fue copresidenta del Foro Internacional de los Pueblos Indígenas sobre el Cambio Climático y defensora de los ODS de la ONU.',
                motivation: 'Ver desaparecer las fuentes de agua de su infancia y comprender que cuando se contamina o se seca un río o un lago, no solo muere la fauna de la selva, sino también la paz, la cultura y la supervivencia de los pueblos.',
              },
              {
                id: 'txai',
                name: 'Txai Suruí',
                country: 'Brasil',
                flag: '🇧🇷',
                image: '/ref-txai.jpg',
                shortDesc: 'Líder indígena Paiter Suruí y activista por la justicia climática.',
                history: 'Hija de los líderes Almir Suruí e Ivaneide Bandeira, creció en el territorio indígena Sete de Setembro en Rondônia, en el corazón de la Amazonía brasileña, rodeada de la lucha de su pueblo contra la deforestación y la minería ilegal. Fundó el Movimiento de la Juventud Indígena de Rondônia.',
                achievements: 'A los 24 años pronunció un discurso histórico en la apertura de la cumbre climática COP26 en Glasgow, siendo la única brasileña en hablar ante líderes mundiales para denunciar la destrucción de la Amazonía y exigir protección real para los defensores ambientales.',
                motivation: 'La memoria de los sabios y los animales de la selva amazónica, y la urgencia de detener la invasión de madereros y mineros ilegales que talan el bosque y envenenan los ríos con mercurio.',
              },
              {
                id: 'greta',
                name: 'Greta Thunberg',
                country: 'Suecia',
                flag: '🇸🇪',
                image: '/ref-greta.jpg',
                shortDesc: 'Activista climática e impulsora de Fridays for Future.',
                history: 'En agosto de 2018, con solo 15 años, comenzó a sentarse cada viernes frente al Parlamento sueco con un cartel pintado a mano ("Huelga escolar por el clima") al comprobar la falta de acción política frente a la crisis ecológica y la pérdida de biodiversidad.',
                achievements: 'Su protesta individual inspiró el movimiento global Fridays for Future, movilizando a millones de jóvenes en más de 150 países. Expuso ante la ONU, el Parlamento Europeo y el Foro de Davos, y fue nombrada Persona del Año por la revista Time.',
                motivation: 'La evidencia científica sobre el colapso climático y la destrucción de ecosistemas vitales como la selva amazónica —pulmón y regulador hídrico del planeta—, impulsándola a exigir justicia para que los bosques, la fauna y los ríos sigan vivos.',
              },
            ].map((ref) => (
              <button
                key={ref.id}
                type="button"
                className="referente-person-card"
                onClick={() => setSelectedReferente(ref)}
              >
                <div className="referente-img-box">
                  <img src={ref.image} alt={ref.name} className="referente-img" />
                </div>
                <div className="referente-info-box">
                  <h4 className="referente-name">{ref.name}</h4>
                  <div className="referente-country-pill">
                    <span>{ref.flag}</span>
                    <span>{ref.country}</span>
                  </div>
                  <p className="referente-description">{ref.shortDesc}</p>
                  <span className="referente-card-cta">{t.referentes.cta}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Nota al pie */}
          <div className="referentes-bottom-disclaimer">
            <span>{t.referentes.disclaimer}</span>
          </div>

          {/* Ventana Modal con Historia, Reconocimiento e Impulso de cada Representante */}
          {selectedReferente && (
            <div className="map-modal-overlay" onClick={() => setSelectedReferente(null)}>
              <div className="referente-modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="referente-modal-header">
                  <div className="referente-modal-profile">
                    <img
                      src={selectedReferente.image}
                      alt={selectedReferente.name}
                      className="referente-modal-avatar"
                    />
                    <div>
                      <div className="referente-country-pill" style={{ marginBottom: 6 }}>
                        <span>{selectedReferente.flag}</span>
                        <span>{selectedReferente.country}</span>
                      </div>
                      <h3 className="referente-modal-name">{selectedReferente.name}</h3>
                      <p className="referente-modal-role">{selectedReferente.shortDesc}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-modal-close"
                    onClick={() => setSelectedReferente(null)}
                    title="Cerrar ventana"
                  >
                    ✕
                  </button>
                </div>

                <div className="referente-modal-sections">
                  <div className="referente-story-block">
                    <h4 className="story-block-title">{t.referentes.modalHistory}</h4>
                    <p className="story-block-text">{selectedReferente.history}</p>
                  </div>

                  <div className="referente-story-block story-achievements">
                    <h4 className="story-block-title">{t.referentes.modalAchievements}</h4>
                    <p className="story-block-text">{selectedReferente.achievements}</p>
                  </div>

                  <div className="referente-story-block story-motivation">
                    <h4 className="story-block-title">{t.referentes.modalMotivation}</h4>
                    <p className="story-block-text">{selectedReferente.motivation}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Sección Proyectos y Plataforma Aprende */}
      <section className="section-wrapper section-proyectos-elegante" id="proyectos">
        <div className="proyectos-bg-glow" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-block">
            <span className="section-badge-pill proyectos-badge-light">{t.proyectos.pill}</span>
            <h2 className="section-title proyectos-title-light">{t.proyectos.title}</h2>
            <p className="section-subtitle proyectos-subtitle-light">
              {t.proyectos.subtitle}
            </p>
          </div>

          <div className="projects-grid" style={{ marginBottom: 54 }}>
            {ACTIVE_PROJECTS.map((proj, idx) => (
              <div key={idx} className="project-card-item">
                <span className="project-category-tag">{proj.category}</span>
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.desc}</p>

                <div className="project-progress-wrapper">
                  <div className="project-progress-header">
                    <span>Meta: {proj.target}</span>
                    <span style={{ color: 'var(--c-cyan-primary)' }}>{proj.progress}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${proj.progress}%` }} />
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--c-text-muted)', marginTop: 8 }}>
                    Responsable: {proj.leader}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="section-header-block" style={{ marginTop: 20 }}>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#FFFFFF' }}>
              {t.proyectos.coursesTitle}
            </h3>
            <p style={{ color: '#CBD5E1', fontSize: '0.95rem' }}>
              {t.proyectos.coursesSubtitle}
            </p>
          </div>

          <div className="courses-cards-grid">
            {COURSES.map((course) => (
              <div
                key={course.id}
                className="course-item-card course-clickable-card"
                onClick={() => setSelectedCourseModal(course)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedCourseModal(course)
                  }
                }}
              >
                <div className="course-img-box">
                  <img src={course.image} alt={course.title} />
                  <span className="course-badge-pill">{course.badge}</span>
                </div>
                <div className="course-content-block">
                  <span className="course-meta-time">⏱ {course.duration} • {course.level}</span>
                  <h4 className="course-title-main">{course.title}</h4>
                  <div className="course-actions-row">
                    <button
                      type="button"
                      className="btn-open-syllabus"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedCourseModal(course)
                      }}
                    >
                      {t.proyectos.learnBtn}
                    </button>
                    <button
                      type="button"
                      className="btn-course-inscribirme"
                      onClick={(e) => {
                        e.stopPropagation()
                        onOpenLogin()
                      }}
                    >
                      {t.proyectos.enrollBtn}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección Contacto, Boletín y Donación Comunitaria */}
      <section className="section-wrapper section-dark section-nanay-limpio" id="contacto">
        <div className="container">
          <div className="contact-newsletter-grid">
            <div className="contact-box-card">
              <span className="section-badge-pill denuncia-badge-pastel">
                {t.contacto.denunciaBadge}
              </span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#881337', marginBottom: 8 }}>
                {t.contacto.denunciaTitle}
              </h3>
              <p style={{ color: '#4C0519', fontSize: '0.9rem', marginBottom: 24, opacity: 0.85 }}>
                {t.contacto.denunciaDesc}
              </p>

              {contactSuccess && (
                <div style={{ padding: 14, background: '#DCFCE7', color: '#166534', borderRadius: 'var(--radius-md)', fontWeight: 700, marginBottom: 16 }}>
                  ✓ ¡Denuncia recibida! Se abrió la ventana para publicar tu artículo y unirte como voluntario.
                </div>
              )}

              <form onSubmit={handleContactSubmit}>
                <div className="form-field-group">
                  <label className="form-field-label" style={{ color: '#881337' }}>Nombre o Seudónimo (Opcional)</label>
                  <input
                    type="text"
                    className="form-field-input"
                    placeholder="Tu nombre o anónimo"
                    value={denunciaNombre}
                    onChange={(e) => setDenunciaNombre(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field-group">
                  <label className="form-field-label" style={{ color: '#881337' }}>Correo Electrónico de Contacto</label>
                  <input
                    type="email"
                    className="form-field-input"
                    placeholder="tu@email.com"
                    value={denunciaCorreo}
                    onChange={(e) => setDenunciaCorreo(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field-group">
                  <label className="form-field-label" style={{ color: '#881337' }}>Detalles del Reporte Químico / Dragas</label>
                  <textarea
                    rows="4"
                    className="form-field-textarea"
                    placeholder="Indica ubicación aproximada, afluente, presencia de balsas mineras o vertidos..."
                    value={denunciaDetalle}
                    onChange={(e) => setDenunciaDetalle(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn-submit-main btn-denuncia-pastel">
                  {t.contacto.denunciaSubmit}
                </button>
              </form>
            </div>

            <div className="newsletter-box-card">
              <span className="section-badge-pill" style={{ background: '#FFFFFF', color: '#0284C7', borderColor: '#7DD3FC' }}>
                {t.contacto.boletinBadge}
              </span>
              <h3 style={{ fontSize: '2rem', fontWeight: 900, color: '#0C4A6E', margin: '12px 0' }}>
                {t.contacto.boletinTitle}
              </h3>
              <p style={{ fontSize: '0.96rem', color: '#0369A1', lineHeight: 1.7, marginBottom: 30 }}>
                {t.contacto.boletinDesc}
              </p>

              <form onSubmit={handleNewsletterSubmit} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  type="email"
                  required
                  placeholder={t.contacto.boletinPlaceholder}
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="form-field-input"
                  style={{ flex: 1, minWidth: 240, background: '#FFFFFF', color: '#0F172A', borderColor: '#7DD3FC' }}
                />
                <button type="submit" className="btn-subscribe-cyan">
                  {t.contacto.boletinSubmit}
                </button>
              </form>

              {newsletterSuccess && (
                <div style={{ marginTop: 18, padding: 16, background: '#FFFFFF', border: '1.5px solid #38BDF8', borderRadius: 'var(--radius-md)', color: '#0C4A6E' }}>
                  <div style={{ fontWeight: 800, marginBottom: 8 }}>
                    🎉 ¡Suscripción activa! Ya tienes acceso a todos los boletines, reportes satelitales y noticias comunitarias.
                  </div>
                  <button
                    type="button"
                    className="btn-subscribe-cyan"
                    style={{ fontSize: '0.84rem', padding: '8px 16px' }}
                    onClick={() => setShowBoletinesModal(true)}
                  >
                    📰 Abrir Boletines, Reportes y Noticias →
                  </button>
                </div>
              )}

              <div style={{ marginTop: 24, fontSize: '0.82rem', color: '#0369A1', fontWeight: 600 }}>
                💧 Juntos por un río Nanay vivo y libre de contaminación química.
              </div>
            </div>
          </div>

          {/* Ventana / Tarjeta Inferior de Donación y Ayuda Comunitaria */}
          <div className="donacion-comunitaria-window">
            <div className="donacion-header-col">
              <span className="donacion-badge-pill">{t.contacto.donacionBadge}</span>
              <h3 className="donacion-title">
                {t.contacto.donacionTitle}
              </h3>
              <p className="donacion-desc">
                {t.contacto.donacionDesc}
              </p>

              <div className="donacion-impact-stats">
                <div className="don-stat">
                  <strong>100%</strong>
                  <span>{t.contacto.donacionStat1}</span>
                </div>
                <div className="don-stat">
                  <strong>+420</strong>
                  <span>{t.contacto.donacionStat2}</span>
                </div>
              </div>
            </div>

            <div className="donacion-form-col">
              {donationSuccess ? (
                <div className="donacion-success-card">
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>💚</div>
                  <h4>¡Gracias por tu Ayuda Comunitaria!</h4>
                  <p>
                    Hemos registrado tu compromiso de apoyo (<strong>{donationOption}</strong> mediante <strong>{donationMethod}</strong>).
                    {donationDonor ? ` ¡Muchas gracias, ${donationDonor}!` : ''} Juntos protegemos la vida en el Río Nanay.
                  </p>
                  <button
                    type="button"
                    className="btn-donacion-reset"
                    onClick={() => setDonationSuccess(false)}
                  >
                    Realizar otro aporte
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDonationSubmit} className="donacion-form-box">
                  <label className="donacion-label">Elige el tipo de donación o ayuda:</label>
                  <div className="donacion-options-grid">
                    {[
                      'S/ 25 · Kit de Muestreo',
                      'S/ 50 · Reforestación Ribereña',
                      'S/ 100 · Patrullaje Fluvial',
                      'Ayuda en Víveres / Equipos',
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`donacion-opt-btn ${donationOption === opt ? 'active' : ''}`}
                        onClick={() => setDonationOption(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <div className="donacion-row-inputs">
                    <div style={{ flex: 1, minWidth: 180 }}>
                      <label className="donacion-label">Medio de apoyo:</label>
                      <select
                        className="form-field-input donacion-input"
                        value={donationMethod}
                        onChange={(e) => setDonationMethod(e.target.value)}
                      >
                        <option value="Yape / Plin">Yape / Plin (945 812 390)</option>
                        <option value="Transferencia Bancaria">Transferencia Bancaria CCI</option>
                        <option value="Entrega Presencial en Iquitos">Entrega de Víveres / Equipos en Iquitos</option>
                      </select>
                    </div>
                    <div style={{ flex: 1, minWidth: 180 }}>
                      <label className="donacion-label">Tu Nombre (Opcional):</label>
                      <input
                        type="text"
                        className="form-field-input donacion-input"
                        placeholder="Ej. María López"
                        value={donationDonor}
                        onChange={(e) => setDonationDonor(e.target.value)}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-donacion-submit">
                    {t.contacto.donacionSubmit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Ventana Modal al Enviar Denuncia Segura: Publicar Nuevo Artículo & Unirse como Voluntario */}
      {showDenunciaModal && (
        <div className="map-modal-overlay" onClick={() => setShowDenunciaModal(false)}>
          <div className="denuncia-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="denuncia-modal-header">
              <div>
                <span className="denuncia-modal-pill">🚨 DENUNCIA SEGURA REGISTRADA</span>
                <h3 className="denuncia-modal-title">
                  Publica tu Alerta en la Web y Únete a los Voluntarios del Río Nanay
                </h3>
              </div>
              <button
                type="button"
                className="btn-modal-close"
                style={{ color: '#881337', background: '#FFE4E6', borderColor: '#FDA4AF' }}
                onClick={() => setShowDenunciaModal(false)}
              >
                ✕
              </button>
            </div>

            {/* Pestañas de la ventana */}
            <div className="denuncia-tabs-row">
              <button
                type="button"
                className={`denuncia-tab-btn ${denunciaModalTab === 'articulo' ? 'active' : ''}`}
                onClick={() => setDenunciaModalTab('articulo')}
              >
                📰 1. Crear Nuevo Artículo para la Web
              </button>
              <button
                type="button"
                className={`denuncia-tab-btn ${denunciaModalTab === 'voluntario' ? 'active' : ''}`}
                onClick={() => setDenunciaModalTab('voluntario')}
              >
                🤝 2. Ser Parte de los Voluntarios del Nanay
              </button>
            </div>

            {denunciaModalTab === 'articulo' ? (
              articlePublishedMsg ? (
                <div className="denuncia-modal-success">
                  <h4>✅ ¡Artículo publicado con éxito en la página web!</h4>
                  <p>
                    Tu reporte ya forma parte de los expedientes e informes visibles en la portada para alertar a la ciudadanía.
                  </p>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 14 }}>
                    <button
                      type="button"
                      className="btn-submit-main"
                      onClick={() => setDenunciaModalTab('voluntario')}
                    >
                      Ahora unirme como Voluntario →
                    </button>
                    <button
                      type="button"
                      className="btn-expediente-dismiss"
                      onClick={() => setShowDenunciaModal(false)}
                    >
                      Ver en la página
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handlePublishPublicArticleSubmit} className="denuncia-modal-form">
                  <div className="form-field-group">
                    <label className="form-field-label">Título del Nuevo Artículo</label>
                    <input
                      type="text"
                      className="form-field-input"
                      value={newArtTitle}
                      onChange={(e) => setNewArtTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <div className="form-field-group">
                      <label className="form-field-label">Categoría</label>
                      <select
                        className="form-field-input"
                        value={newArtCategory}
                        onChange={(e) => setNewArtCategory(e.target.value)}
                      >
                        <option value="Noticia">Noticia</option>
                        <option value="Informe">Informe</option>
                        <option value="Investigación">Investigación</option>
                        <option value="Comunidad">Comunidad</option>
                        <option value="Medio Ambiente">Medio Ambiente</option>
                      </select>
                    </div>
                    <div className="form-field-group">
                      <label className="form-field-label">Imagen del Artículo</label>
                      <select
                        className="form-field-input"
                        value={newArtImage}
                        onChange={(e) => setNewArtImage(e.target.value)}
                      >
                        <option value="/curso-mineria-ilegal.jpg">Dragas de Minería Ilegal</option>
                        <option value="/thumb-draga-sunset.jpg">Atardecer en Zona de Dragado</option>
                        <option value="/curso-monitoreo-agua.jpg">Monitoreo Comunitario de Agua</option>
                        <option value="/curso-voluntarios-rio.jpg">Voluntarios Cuidando el Río</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field-group">
                    <label className="form-field-label">Contenido / Descripción del Reporte</label>
                    <textarea
                      rows="4"
                      className="form-field-textarea"
                      value={newArtSummary}
                      onChange={(e) => setNewArtSummary(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn-submit-main">
                    Publicar Artículo en la Página Web →
                  </button>
                </form>
              )
            ) : volunteerJoinedMsg ? (
              <div className="denuncia-modal-success">
                <h4>🌿 ¡Bienvenido/a al Equipo de Voluntarios del Río Nanay!</h4>
                <p>
                  Registramos a <strong>{volName}</strong> en el área de <strong>{volArea}</strong>. Te contactaremos pronto para coordinar las jornadas de protección del río.
                </p>
                <button
                  type="button"
                  className="btn-submit-main"
                  style={{ marginTop: 14 }}
                  onClick={() => setShowDenunciaModal(false)}
                >
                  Finalizar y Volver a la Web
                </button>
              </div>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="denuncia-modal-form">
                <div className="form-field-group">
                  <label className="form-field-label">Nombre Completo del Voluntario</label>
                  <input
                    type="text"
                    className="form-field-input"
                    placeholder="Tu nombre y apellido"
                    value={volName}
                    onChange={(e) => setVolName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field-group">
                  <label className="form-field-label">Correo o WhatsApp de Contacto</label>
                  <input
                    type="text"
                    className="form-field-input"
                    placeholder="correo@ejemplo.com o +51 9..."
                    value={volContact}
                    onChange={(e) => setVolContact(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field-group">
                  <label className="form-field-label">¿Cómo deseas ayudar a cuidar el Río Nanay?</label>
                  <select
                    className="form-field-input"
                    value={volArea}
                    onChange={(e) => setVolArea(e.target.value)}
                  >
                    <option value="Monitoreo de Aguas">Monitoreo de Calidad de Aguas y Muestreo</option>
                    <option value="Limpieza y Reforestación">Brigadas de Limpieza y Reforestación Ribereña</option>
                    <option value="Periodismo y Difusión">Periodismo Ciudadano y Difusión de Alertas</option>
                    <option value="Vigilancia y Defensa Legal">Apoyo en Vigilancia Comunitaria y Denuncias</option>
                  </select>
                </div>
                <button type="submit" className="btn-submit-main">
                  Unirme como Voluntario del Río Nanay ✓
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Ventana Modal de Boletines Periodísticos, Reportes Satelitales y Noticias de Comunidades */}
      {showBoletinesModal && (
        <div className="map-modal-overlay" onClick={() => setShowBoletinesModal(false)}>
          <div className="boletines-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="map-modal-header">
              <div>
                <span className="modal-pill-tag">{t.contacto.boletinModalPill}</span>
                <h3 className="modal-main-title">
                  {t.contacto.boletinModalTitle}
                </h3>
              </div>
              <button
                type="button"
                className="btn-modal-close"
                onClick={() => setShowBoletinesModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="boletines-filter-row">
              {[
                { id: 'todos', label: t.expedientes.pills.Todos },
                { id: 'boletin', label: t.publishPortal?.bulletinTypes?.boletin || '📰 Boletines Periodísticos' },
                { id: 'satelital', label: t.publishPortal?.bulletinTypes?.satelital || '🛰️ Reportes Satelitales' },
                { id: 'comunidad', label: t.publishPortal?.bulletinTypes?.comunidad || '🏘️ Noticias de Comunidades' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`boletin-filter-btn ${boletinesFilter === tab.id ? 'active' : ''}`}
                  onClick={() => setBoletinesFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="boletines-cards-grid">
              {[
                ...customBulletins,
                {
                  type: 'boletin',
                  tag: '📰 Boletín Periodístico N° 18',
                  date: 'Noviembre 2026',
                  title: 'Bioacumulación de mercurio en peces de consumo diario en Iquitos',
                  desc: 'Investigación periodística sobre muestras de boquichico y doncella comercializadas en mercados locales tras el incremento de dragas.',
                  image: '/curso-mineria-ilegal.jpg',
                },
                {
                  type: 'boletin',
                  tag: '📰 Boletín Periodístico N° 17',
                  date: 'Octubre 2026',
                  title: 'Operativos de interdicción y rutas clandestinas en el Alto Nanay',
                  desc: 'Crónica de campo sobre el avance de maquinaria pesada y el rol de los fiscales ambientales de Loreto.',
                  image: '/thumb-draga-sunset.jpg',
                },
                {
                  type: 'satelital',
                  tag: '🛰️ Reporte Satelital Sentinel-2',
                  date: 'Actualizado Hoy',
                  title: 'Detección de 28 balsas dragas activas entre Alvarenga y Agua Blanca',
                  desc: 'Imágenes multiespectrales confirman remoción de 142,000 hectáreas de sedimentos y alteración severa del cauce.',
                  image: '/mapa-satelital-nuevo.jpg',
                },
                {
                  type: 'satelital',
                  tag: '🛰️ Reporte Hidrológico',
                  date: 'Noviembre 2026',
                  title: 'Pluma de turbidez avanza hacia Pintuyacu y Bocatoma de Iquitos',
                  desc: 'Monitoreo continuo registra niveles de 14.2 µg/L de mercurio en cabecera y 4.9 µg/L en zona de captación urbana.',
                  image: '/curso-monitoreo-agua.jpg',
                },
                {
                  type: 'comunidad',
                  tag: '🏘️ Noticia de Comunidades',
                  date: 'Esta semana',
                  title: 'Comunidades de Samito y Mishana refuerzan vigilancia ribereña',
                  desc: '34 pueblos indígenas coordinan turnos comunitarios de monitoreo con kits portátiles y drones para proteger la reserva.',
                  image: '/curso-voluntarios-rio.jpg',
                },
                {
                  type: 'comunidad',
                  tag: '🏘️ Noticia de Comunidades',
                  date: 'Noviembre 2026',
                  title: 'Jornada masiva de limpieza y reforestación en Bellavista Nanay',
                  desc: 'Más de 180 voluntarios y vecinos recolectaron residuos plásticos y sembraron plantones nativos en las orillas.',
                  image: '/fondo-personas-ayudando-nanay.jpg',
                },
              ]
                .filter((item) => boletinesFilter === 'todos' || item.type === boletinesFilter)
                .map((item, idx) => (
                  <div key={idx} className="boletin-item-card">
                    <img src={item.image} alt={item.title} className="boletin-item-img" />
                    <div className="boletin-item-body">
                      <div className="boletin-item-meta">
                        <span className="boletin-tag">{item.tag}</span>
                        <span className="boletin-date">{item.date}</span>
                      </div>
                      <h4 className="boletin-item-title">{item.title}</h4>
                      <p className="boletin-item-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Temario */}
      {selectedCourseModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(16, 43, 34, 0.88)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            zIndex: 2000
          }}
          onClick={() => setSelectedCourseModal(null)}
        >
          <div
            style={{
              background: '#fff',
              maxWidth: 580,
              width: '100%',
              borderRadius: 'var(--radius-2xl)',
              padding: 36,
              boxShadow: 'var(--shadow-lg)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <span className="section-badge-pill" style={{ color: 'var(--c-cyan-deep)' }}>{selectedCourseModal.badge}</span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: 'var(--c-green-dark)', marginTop: 6 }}>
                  {selectedCourseModal.title}
                </h3>
              </div>
              <button
                type="button"
                style={{ fontSize: '1.5rem', color: 'var(--c-text-muted)', lineHeight: 1 }}
                onClick={() => setSelectedCourseModal(null)}
              >
                ✕
              </button>
            </div>

            <div style={{ width: '100%', height: 190, borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 16 }}>
              <img
                src={selectedCourseModal.image}
                alt={selectedCourseModal.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--c-text-muted)', marginBottom: 20 }}>
              {t.proyectos.modalDuration} {selectedCourseModal.duration} • {t.proyectos.modalLevel} {selectedCourseModal.level}
            </p>

            <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--c-green-primary)', marginBottom: 12 }}>
              {t.proyectos.modalSyllabus}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
              {selectedCourseModal.syllabus.map((item, i) => (
                <li key={i} style={{ padding: '10px 14px', background: 'var(--c-bg-alt)', borderRadius: 'var(--radius-md)', fontSize: '0.88rem', fontWeight: 600, color: 'var(--c-text-primary)' }}>
                  {item}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn-submit-main"
              onClick={() => {
                setSelectedCourseModal(null)
                onOpenLogin()
              }}
            >
              {t.proyectos.modalEnroll}
            </button>
          </div>
        </div>
      )}

      {/* Ventana Modal de Expedientes Científicos y Comunitarios */}
      {selectedExpedienteModal && EXPEDIENTES_DATA[selectedExpedienteModal] && (
        <div
          className="expediente-modal-overlay"
          onClick={() => setSelectedExpedienteModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="expediente-modal-window"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabecera de la Ventana */}
            <div className="expediente-modal-top">
              <div className="expediente-top-badges">
                <span className="expediente-badge-pill">
                  {EXPEDIENTES_DATA[selectedExpedienteModal].badge}
                </span>
                <span className="expediente-code-tag">
                  {EXPEDIENTES_DATA[selectedExpedienteModal].code}
                </span>
              </div>
              <button
                type="button"
                className="expediente-btn-close"
                onClick={() => setSelectedExpedienteModal(null)}
                aria-label="Cerrar ventana"
              >
                ✕
              </button>
            </div>

            {/* Cuerpo de la Ventana */}
            <div className="expediente-modal-scroll-area">
              <h2 className="expediente-title-main">
                {EXPEDIENTES_DATA[selectedExpedienteModal].title}
              </h2>
              <p className="expediente-subtitle-lead">
                {EXPEDIENTES_DATA[selectedExpedienteModal].subtitle}
              </p>

              {/* Recuadro de resumen pericial */}
              <div className="expediente-lead-highlight-box">
                <span className="expediente-pin-icon">📋</span>
                <p>{EXPEDIENTES_DATA[selectedExpedienteModal].lead}</p>
              </div>

              {/* Indicadores de campo */}
              <div className="expediente-stats-grid">
                {EXPEDIENTES_DATA[selectedExpedienteModal].stats.map((st, i) => (
                  <div key={i} className="expediente-stat-card">
                    <span className="expediente-stat-digit">{st.val}</span>
                    <span className="expediente-stat-text">{st.label}</span>
                  </div>
                ))}
              </div>

              {/* Bloques de análisis técnico */}
              <div className="expediente-analysis-blocks">
                {EXPEDIENTES_DATA[selectedExpedienteModal].sections.map((sec, i) => (
                  <div key={i} className="expediente-analysis-block">
                    <h4 className="expediente-block-heading">{sec.heading}</h4>
                    <p className="expediente-block-body">{sec.content}</p>
                  </div>
                ))}
              </div>

              {/* Informes y documentos de este expediente */}
              <div className="expediente-documents-section">
                <h4 className="expediente-docs-title">
                  Investigaciones e informes asociados ({filteredArticles.length})
                </h4>
                <div className="expediente-docs-grid">
                  {filteredArticles.map((art) => (
                    <div
                      key={art.id}
                      className="expediente-doc-card"
                      onClick={() => {
                        setSelectedExpedienteModal(null)
                        onOpenArticle(art.id)
                      }}
                      title="Abrir este informe completo"
                    >
                      <div className="expediente-doc-thumb-box">
                        <img src={art.image} alt={art.title} className="expediente-doc-thumb" />
                        <span className="expediente-doc-badge">{art.category}</span>
                      </div>
                      <div className="expediente-doc-info">
                        <h5 className="expediente-doc-heading">{art.title}</h5>
                        <p className="expediente-doc-excerpt">{art.excerpt}</p>
                        <div className="expediente-doc-meta">
                          <span>Por {art.author}</span>
                          <span>• {art.readTime} min de lectura</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pie de la Ventana */}
            <div className="expediente-modal-bottom-bar">
              <button
                type="button"
                className="btn-expediente-dismiss"
                onClick={() => setSelectedExpedienteModal(null)}
              >
                Cerrar ventana
              </button>
              <button
                type="button"
                className="btn-expediente-explore"
                onClick={() => {
                  setSelectedExpedienteModal(null)
                  const el = document.getElementById('informes')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Explorar artículos en la página ↓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Institucional */}
      <footer className="site-footer-dark">
        <div className="container">
          <div className="footer-columns-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <NanayConcientizacionLogo size={40} />
                <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#fff' }}>
                  CONTAMINACIÓN QUÍMICA RÍO NANAY
                </span>
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.7, opacity: 0.85, maxWidth: 380 }}>
                {t.footer.desc}
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="share-pill-btn share-fb" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Facebook</a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="share-pill-btn share-x" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>X / Twitter</a>
                <a href="https://wa.me/" target="_blank" rel="noreferrer" className="share-pill-btn share-wa" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>WhatsApp</a>
              </div>
            </div>

            <div>
              <div className="footer-col-title">Secciones</div>
              <ul className="footer-links-list">
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#informes">Informes Químicos</a></li>
                <li><a href="#mapa">Mapa de Puntos Críticos</a></li>
                <li><a href="#problema">El Problema y Solución</a></li>
                <li><a href="#proyectos">Proyectos & Cursos</a></li>
              </ul>
            </div>

            <div>
              <div className="footer-col-title">Puntos de Monitoreo</div>
              <ul className="footer-links-list">
                <li><a href="#mapa">1. Alto Nanay (Cabeceras)</a></li>
                <li><a href="#mapa">2. Río Pintuyacu</a></li>
                <li><a href="#mapa">3. Santa María de Nanay</a></li>
                <li><a href="#mapa">4. Bocatoma Iquitos</a></li>
                <li><a href="#contacto">Canal de Denuncias</a></li>
              </ul>
            </div>

            <div>
              <div className="footer-col-title">Concientización</div>
              <ul className="footer-links-list">
                <li><span style={{ color: '#fff' }}>Iquitos, Loreto — Perú</span></li>
                <li><span>defensa@nanayvivo.pe</span></li>
                <li><span>Campaña "Agua Limpia para el Nanay"</span></li>
                <li><a href="#inicio" onClick={onOpenLogin} style={{ color: 'var(--c-cyan-light)', fontWeight: 700 }}>Acceso Administrador CMS</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>{t.footer.rights}</span>
            <span>{t.footer.motto}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
