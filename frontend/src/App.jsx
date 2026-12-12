import { useEffect, useMemo, useRef, useState } from 'react'
import { loadCards } from './lib/store'
import { countsFor } from './lib/srs'
import { stopSpeaking } from './lib/speech'
import { useRoute, navigate } from './app/router'
import { ALL_NAV, BOTTOM_NAV, NAV } from './app/nav'
import SettingsPanel from './app/SettingsPanel'
import { useSpeaking } from './components'

import HomeView from './views/Home'
import CourseView from './views/Course'
import LessonsView from './views/Lessons'
import CardsView from './views/Cards'
import ReviewView from './views/Review'
import QuizView from './views/Quiz'
import BankView from './views/Bank'
import UnitsView from './views/Units'
import GrammarView from './views/Grammar'
import VerbsView from './views/Verbs'
import DialoguesView from './views/Dialogues'
import GameView from './views/Game'
import SpeakingView from './views/Speaking'
import SearchView from './views/Search'
import SentencesView from './views/Sentences'
import ExchangeView from './views/Exchange'
/* --------------------------------- shell ---------------------------------- */

export default function App() {
  const route = useRoute()
  const [version, setVersion] = useState(0)
  const reload = () => setVersion((v) => v + 1)
  const cards = useMemo(() => loadCards(), [version])

  const [menuOpen, setMenuOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const settingsRef = useRef(null)
  const { speaking } = useSpeaking()

  const active = ALL_NAV.find((i) => i.tab === route.tab) ?? ALL_NAV[0]
  const dueCount = useMemo(() => countsFor(cards).due, [cards])

  // Stop audio and go back to the top whenever the destination changes.
  useEffect(() => {
    stopSpeaking()
    window.scrollTo({ top: 0 })
    setMenuOpen(false)
  }, [route.tab, route.segments[1]])

  // Close the settings popover on outside click / Escape.
  useEffect(() => {
    if (!settingsOpen) return
    const onClick = (e) => {
      if (!settingsRef.current?.contains(e.target)) setSettingsOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setSettingsOpen(false)
    window.addEventListener('click', onClick)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('click', onClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [settingsOpen])

  // "/" or ⌘K jumps to search from anywhere.
  useEffect(() => {
    function onKey(e) {
      if (e.target.matches?.('input, textarea, select')) return
      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault()
        navigate('/search')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Plain function (not a component) so the sidebar doesn't remount each render.
  function renderNav(onPick) {
    return NAV.map((group) => (
      <div key={group.title} className="nav-group">
        <p className="nav-group-title">{group.title}</p>
        {group.items.map((item) => (
          <button
            key={item.tab}
            type="button"
            className={item.tab === route.tab ? 'nav-item active' : 'nav-item'}
            aria-current={item.tab === route.tab ? 'page' : undefined}
            onClick={() => {
              navigate(item.path)
              onPick?.()
            }}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {item.badge === 'due' && dueCount > 0 && <span className="nav-badge">{dueCount}</span>}
          </button>
        ))}
      </div>
    ))
  }

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        跳到主要內容
      </a>

      <aside className={menuOpen ? 'sidebar open' : 'sidebar'}>
        <button type="button" className="brand" onClick={() => navigate('/home')}>
          <span className="brand-flag" aria-hidden="true">🇫🇷</span>
          <span className="brand-text">
            <span className="brand-name">法文學習</span>
            <span className="brand-sub">Apprendre le français</span>
          </span>
        </button>

        <nav className="nav" aria-label="主要導覽">
          {renderNav(() => setMenuOpen(false))}
        </nav>

        <p className="sidebar-foot">
          <kbd>/</kbd> 快速搜尋 · 進度儲存在這台裝置
        </p>
      </aside>

      {menuOpen && (
        <div className="scrim" onClick={() => setMenuOpen(false)} aria-hidden="true" />
      )}

      <div className="content">
        <header className="topbar">
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label="開啟選單"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>
          <span className="topbar-title">
            <span aria-hidden="true">{active.icon}</span> {active.label}
          </span>
          <div className="topbar-actions">
            {speaking && (
              <button type="button" className="btn btn-sm btn-ghost stop-btn" onClick={stopSpeaking}>
                ■ 停止播放
              </button>
            )}
            <button
              type="button"
              className="icon-btn"
              aria-label="搜尋"
              onClick={() => navigate('/search')}
            >
              🔍
            </button>
            <div className="settings-anchor" ref={settingsRef}>
              <button
                type="button"
                className="icon-btn"
                aria-label="設定"
                aria-expanded={settingsOpen}
                onClick={(e) => {
                  e.stopPropagation()
                  setSettingsOpen((o) => !o)
                }}
              >
                ⚙️
              </button>
              {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}
            </div>
          </div>
        </header>

        <main id="main" className={`view view-${route.tab}`} key={route.tab}>
          {route.tab === 'home' && <HomeView cards={cards} />}
          {route.tab === 'course' && <CourseView route={route} />}
          {route.tab === 'lessons' && <LessonsView route={route} />}
          {route.tab === 'cards' && <CardsView cards={cards} reload={reload} route={route} />}
          {route.tab === 'review' && <ReviewView cards={cards} reload={reload} route={route} />}
          {route.tab === 'quiz' && <QuizView cards={cards} route={route} />}
          {route.tab === 'bank' && <BankView cards={cards} reload={reload} />}
          {route.tab === 'sentences' && <SentencesView />}
          {route.tab === 'exchange' && <ExchangeView />}
          {route.tab === 'units' && <UnitsView route={route} />}
          {route.tab === 'grammar' && <GrammarView route={route} />}
          {route.tab === 'verbs' && <VerbsView route={route} />}
          {route.tab === 'dialogues' && <DialoguesView route={route} />}
          {route.tab === 'game' && <GameView route={route} />}
          {route.tab === 'speaking' && <SpeakingView route={route} />}
          {route.tab === 'search' && <SearchView cards={cards} reload={reload} route={route} />}
        </main>
      </div>

      <nav className="bottomnav" aria-label="快速導覽">
        {BOTTOM_NAV.map((item) => (
          <button
            key={item.tab}
            type="button"
            className={item.tab === route.tab ? 'bottomnav-item active' : 'bottomnav-item'}
            aria-current={item.tab === route.tab ? 'page' : undefined}
            onClick={() => navigate(item.path)}
          >
            <span className="bottomnav-icon" aria-hidden="true">
              {item.icon}
              {item.badge === 'due' && dueCount > 0 && <span className="dot" />}
            </span>
            <span className="bottomnav-label">{item.label}</span>
          </button>
        ))}
        <button
          type="button"
          className="bottomnav-item"
          aria-label="更多"
          onClick={() => setMenuOpen(true)}
        >
          <span className="bottomnav-icon" aria-hidden="true">☰</span>
          <span className="bottomnav-label">更多</span>
        </button>
      </nav>
    </div>
  )
}
