import React, { useState, useEffect } from 'react'
import { UxFlowBar } from './components/UxFlowBar.jsx'
import { LandingView } from './components/LandingView.jsx'
import { ArticleDetailView } from './components/ArticleDetailView.jsx'
import { LoginView } from './components/LoginView.jsx'
import { DashboardView } from './components/DashboardView.jsx'
import { EditorView } from './components/EditorView.jsx'
import { PublishPortalView } from './components/PublishPortalView.jsx'
import { GuardianAssistant } from './components/GuardianAssistant.jsx'
import { getTranslation } from './i18n/translations.js'

import {
  getArticles,
  getArticleById,
  saveArticle,
  deleteArticle,
  isLoggedIn as checkLoggedIn,
  login as performLogin,
  logout as performLogout,
} from './data.js'

export default function App() {
  // Estado del Frame activo: 'landing' (Frame 1) | 'detail' (Frame 2) | 'login' (Frame 3) | 'dashboard' (Frame 4) | 'editor' (Frame 5)
  const [activeFrame, setActiveFrame] = useState('landing')
  const [currentArticleId, setCurrentArticleId] = useState('1')
  const [editingArticleId, setEditingArticleId] = useState(null)
  const [articles, setArticles] = useState(() => getArticles())
  const [customBulletins, setCustomBulletins] = useState(() => {
    try {
      const saved = localStorage.getItem('nanay_custom_bulletins_v1')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [isLogged, setIsLogged] = useState(() => checkLoggedIn())
  const [lang, setLangState] = useState(() => {
    try {
      const prefs = JSON.parse(localStorage.getItem('nanay_guardian_prefs_v1') || '{}')
      return prefs.lang || 'es'
    } catch {
      return 'es'
    }
  })

  const setLang = (nextLang) => {
    setLangState(nextLang)
    try {
      const prev = JSON.parse(localStorage.getItem('nanay_guardian_prefs_v1') || '{}')
      localStorage.setItem('nanay_guardian_prefs_v1', JSON.stringify({ ...prev, lang: nextLang }))
    } catch {
      // Ignorar errores de almacenamiento
    }
  }

  const t = getTranslation(lang)
  const [visitorUser, setVisitorUser] = useState(() => {
    try {
      const stored = localStorage.getItem('nanay_visitor_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  // Refrescar artículos desde localStorage
  const refreshArticles = () => {
    setArticles(getArticles())
  }

  // Sincronización con Hash Navigation
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash || '#/'

      if (hash.startsWith('#/article/') || hash.startsWith('#article-')) {
        const id = hash.replace('#/article/', '').replace('#article-', '')
        setCurrentArticleId(id)
        setActiveFrame('detail')
      } else if (hash === '#/login' || hash === '#login') {
        setActiveFrame('login')
      } else if (hash === '#/dashboard' || hash === '#dashboard') {
        setActiveFrame('dashboard')
      } else if (hash === '#/editor' || hash === '#editor') {
        setActiveFrame('editor')
      } else if (hash === '#/publicar' || hash === '#publicar') {
        setActiveFrame('publish')
      } else if (hash === '#/' || hash === '#landing' || hash === '') {
        setActiveFrame('landing')
      }
    }

    window.addEventListener('hashchange', handleHash)
    handleHash()

    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  // Desplazamiento al inicio al cambiar de pantalla
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeFrame, currentArticleId])

  // Navegación fluida entre Frames
  const navigateFrame = (frame, articleId = null) => {
    if (frame === 'detail') {
      const id = articleId || currentArticleId || '1'
      setCurrentArticleId(id)
      window.location.hash = `#/article/${id}`
    } else if (frame === 'login') {
      window.location.hash = '#/login'
    } else if (frame === 'dashboard') {
      window.location.hash = '#/dashboard'
    } else if (frame === 'editor') {
      window.location.hash = '#/editor'
    } else if (frame === 'publish') {
      window.location.hash = '#/publicar'
    } else {
      window.location.hash = '#/'
    }
    setActiveFrame(frame)
  }

  // Acciones de Artículos
  const handleOpenArticle = (id) => {
    setCurrentArticleId(id)
    navigateFrame('detail', id)
  }

  const handleOpenCreatePost = () => {
    setEditingArticleId(null)
    navigateFrame('editor')
  }

  const handleOpenEditPost = (id) => {
    setEditingArticleId(id)
    navigateFrame('editor')
  }

  const handleDeletePost = (id) => {
    const target = articles.find(a => String(a.id) === String(id))
    const title = target ? target.title : 'este artículo'
    if (window.confirm(`¿Confirma que desea eliminar permanentemente "${title}"?`)) {
      deleteArticle(id)
      refreshArticles()
    }
  }

  const handleSaveArticle = (article) => {
    saveArticle(article)
    refreshArticles()
  }

  const handleSaveBulletin = (bulletin) => {
    setCustomBulletins((prev) => {
      const next = [bulletin, ...prev]
      try {
        localStorage.setItem('nanay_custom_bulletins_v1', JSON.stringify(next))
      } catch {
        // Ignorar errores de almacenamiento
      }
      return next
    })
  }

  const handleLoginSuccess = (loginData) => {
    if (loginData?.role === 'admin') {
      performLogin('admin@nanayvivo.pe', '123456')
      setIsLogged(true)
      navigateFrame('publish')
    } else {
      const visitor = loginData || { name: 'Visitante del Nanay', role: 'visitor' }
      setVisitorUser(visitor)
      try {
        localStorage.setItem('nanay_visitor_user', JSON.stringify(visitor))
      } catch (e) {
        console.error(e)
      }
      navigateFrame('publish')
    }
  }

  const handleLogout = () => {
    performLogout()
    try {
      localStorage.removeItem('nanay_visitor_user')
    } catch (e) {
      console.error(e)
    }
    setVisitorUser(null)
    setIsLogged(false)
    navigateFrame('landing')
  }

  const currentArticle = getArticleById(currentArticleId) || articles[0]
  const editingArticle = editingArticleId ? getArticleById(editingArticleId) : null

  return (
    <div className="nanay-vivo-app">
      {/* Renderizado de Frames */}
      {activeFrame === 'landing' && (
        <LandingView
          articles={articles}
          customBulletins={customBulletins}
          onOpenArticle={handleOpenArticle}
          onOpenLogin={() => navigateFrame('login')}
          onOpenDashboard={() => navigateFrame('publish')}
          onPublishPublicArticle={handleSaveArticle}
          isLoggedIn={isLogged}
          visitorUser={visitorUser}
          onLogoutVisitor={handleLogout}
          lang={lang}
          t={t}
        />
      )}

      {activeFrame === 'detail' && (
        <ArticleDetailView
          article={currentArticle}
          allArticles={articles}
          onBack={() => navigateFrame('landing')}
          onSelectArticle={handleOpenArticle}
        />
      )}

      {activeFrame === 'login' && (
        <LoginView
          onLoginSuccess={handleLoginSuccess}
          onBackToPublic={() => navigateFrame('landing')}
          t={t}
        />
      )}

      {activeFrame === 'publish' && (
        <PublishPortalView
          user={visitorUser || { name: 'Redacción Nanay' }}
          articles={articles}
          customBulletins={customBulletins}
          onSaveBulletin={handleSaveBulletin}
          onSaveArticle={handleSaveArticle}
          onBackToPublic={() => navigateFrame('landing')}
          onLogout={handleLogout}
          t={t}
        />
      )}

      {activeFrame === 'dashboard' && (
        <DashboardView
          articles={articles}
          onOpenCreatePost={handleOpenCreatePost}
          onOpenEditPost={handleOpenEditPost}
          onDeletePost={handleDeletePost}
          onBackToPublic={() => navigateFrame('landing')}
          onLogout={handleLogout}
        />
      )}

      {activeFrame === 'editor' && (
        <EditorView
          editingArticle={editingArticle}
          onSaveArticle={handleSaveArticle}
          onBackToList={() => navigateFrame('dashboard')}
        />
      )}

      {(activeFrame === 'landing' || activeFrame === 'login' || activeFrame === 'publish') && (
        <GuardianAssistant lang={lang} onChangeLang={setLang} t={t} />
      )}
    </div>
  )
}
