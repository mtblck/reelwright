import { useEffect, useState } from 'react'
import { AlsoBy, ThemeToggle, useSupportButton, useTheme } from 'site-kit'
import { Mark } from './Mark.jsx'
import { KINDS } from './catalog.js'
import { BASE, GUIDE, guidePath, kindPath } from './routes.js'
import { KOFI, REPO, SKILL } from './links.js'
import starData from './stars.json'

/** The site's three sections, in the header and the footer. */
const SECTIONS = [
  { key: 'overview', label: 'Overview', href: BASE },
  { key: 'catalog', label: 'Catalog', href: kindPath() },
  { key: 'guide', label: 'Guide', href: guidePath('install') },
]

function Header({ section, theme, onToggleTheme }) {
  const [lifted, setLifted] = useState(false)
  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className="bk-top" data-lifted={lifted || undefined}>
      <div className="bk-top-in">
        <a href={BASE} className="bk-name" aria-label="Reelwright, the overview">
          <Mark />
          <span className="bk-name-text rw-word">Reelwright</span>
        </a>
        <nav aria-label="Reelwright">
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.key}>
                <a href={s.href} aria-current={s.key === section ? 'page' : undefined}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} className="rw-theme" />
        <a className="rw-top-cta" href={guidePath('install')}>
          Install
        </a>
      </div>
    </header>
  )
}

const FOOT = [
  { title: 'Catalog', links: KINDS.map((k) => ({ label: k.label, href: kindPath(k.key) })) },
  { title: 'Guide', links: GUIDE.slice(0, 5).map((g) => ({ label: g.title, href: guidePath(g.key) })) },
  {
    title: 'Project',
    links: [
      { label: 'Source on GitHub', href: REPO },
      { label: 'The skill', href: `${SKILL}/SKILL.md` },
      { label: 'Report an issue', href: `${REPO}/issues` },
    ],
  },
]

function Footer() {
  return (
    <footer className="bk-foot">
      <div className="bk-foot-in">
        <div className="bk-foot-grid">
          <div className="bk-foot-about">
            <p className="bk-foot-name">
              <Mark />
              <span className="rw-word">Reelwright</span>
            </p>
            <p>Promo videos, cut from your repo. A free Claude Code plugin, MIT licensed; the name and logos are not.</p>
            <p className="bk-hand">The reel on the overview came out of the plugin.</p>
          </div>
          {FOOT.map((col) => (
            <nav key={col.title} className="bk-foot-col" aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="bk-foot-base">
          Made by Matt Black: <a href="/">see more of my work</a>. If Reelwright saves you an afternoon in an editor,{' '}
          <a href={KOFI}>a tip on Ko-fi</a> or <a href={REPO}>a star on GitHub</a> is always welcome.{' '}
          <a href="/privacy">Privacy</a>. <AlsoBy slug="reelwright" />.
        </p>
      </div>
    </footer>
  )
}

/** One reel at a time: starting any video pauses the others, so two voices never talk over each other. */
function useOneAtATime() {
  useEffect(() => {
    const onPlay = (event) => {
      if (event.target.muted) return
      document.querySelectorAll('video').forEach((v) => v !== event.target && v.pause())
    }
    const onSound = (event) => {
      if (!event.target.muted && !event.target.paused) onPlay(event)
    }
    document.addEventListener('play', onPlay, true)
    document.addEventListener('volumechange', onSound, true)
    return () => {
      document.removeEventListener('play', onPlay, true)
      document.removeEventListener('volumechange', onSound, true)
    }
  }, [])
}

/** What every page shares: the skip link, header, footer and the floating Support button. */
export function Shell({ section, children }) {
  const [theme, toggleTheme] = useTheme()
  useSupportButton({ kofi: KOFI, stars: starData, className: 'bk-tipjar', footer: '.bk-foot', theme })
  useOneAtATime()
  return (
    <>
      <a href="#main" className="bk-skip">
        Skip to the content
      </a>
      <Header section={section} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" data-section={section}>
        {typeof children === 'function' ? children(theme) : children}
      </main>
      <Footer />
    </>
  )
}
