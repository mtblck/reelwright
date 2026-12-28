/**
 * The site's little moving pictures: the ways one scene can become the next,
 * and each look's frame (the catalog's small demos are in MiniDemos.jsx).
 * Every tile is CSS, an approximation of a render: the real thing is Remotion at 1080p with a voice over it. Keeping
 * them as CSS means the page can show two dozen moves without two dozen videos.
 * Each one rests while it's off screen (motion.js).
 *
 * The scenes inside the tiles wear the brand's own colors in both themes, like
 * frames of a video rather than parts of the page. Everything animated carries
 * `animation-delay: var(--d)` so a section can be paused mid-move: see
 * `[data-motion='off']` in demos/scenes.css.
 */
import { Mark } from './Mark.jsx'
import { restOffScreen } from './motion.js'

// ── The little scenes the tiles are cut from ───────────────────────────────
const SCENES = {
  statement: (
    <div className="rwd-sc" data-bg="dark">
      <p className="rwd-kicker">The problem</p>
      <p className="rwd-big">A promo takes a day in an editor.</p>
    </div>
  ),
  title: (
    <div className="rwd-sc rwd-sc-mid" data-bg="brand">
      <Mark size="1.9em" className="rw-mark rwd-mark" />
      <p className="rwd-word">Reelwright</p>
      <p className="rwd-sub">Promo videos, cut from your repo.</p>
    </div>
  ),
  screen: (
    <div className="rwd-sc" data-bg="dark">
      <div className="rwd-window">
        <div className="rwd-chrome">
          <i />
          <i />
          <i />
          <span>app.example.com</span>
        </div>
        <div className="rwd-ui">
          <div className="rwd-side">
            <i />
            <i />
            <i />
          </div>
          <div className="rwd-body">
            <i className="rwd-w70" />
            <i className="rwd-w40" />
            <div className="rwd-chart">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
      <p className="rwd-cap">The app, doing its one job</p>
    </div>
  ),
  kinetic: (
    <div className="rwd-sc rwd-sc-mid" data-bg="accent">
      <p className="rwd-slam">Voiced.</p>
    </div>
  ),
  stat: (
    <div className="rwd-sc rwd-sc-mid" data-bg="paper">
      <p className="rwd-stat">26.7s</p>
      <p className="rwd-sub">one story, three cuts</p>
    </div>
  ),
}

export const Scene = ({ kind }) => SCENES[kind]

export function MotionToggle({ on, onToggle, label }) {
  return (
    <button type="button" className="rwd-motion" onClick={onToggle} aria-pressed={!on}>
      <span className="rwd-motion-glyph" data-on={on || undefined} aria-hidden="true" />
      {on ? 'Pause' : 'Play'} the {label}
    </button>
  )
}

// ── Transitions ────────────────────────────────────────────────────────────
/** Which little scenes each transition cuts between, by its catalog key. */
const WAYS_IN = {
  cut: { a: 'statement', b: 'kinetic' },
  slide: { a: 'statement', b: 'title' },
  fade: { a: 'title', b: 'statement' },
  zoom: { a: 'statement', b: 'screen' },
  splice: { a: 'statement', b: 'stat' },
  push: { a: 'screen', b: 'stat' },
  mask: { a: 'statement', b: 'title' },
  whip: { a: 'screen', b: 'kinetic' },
  glitch: { a: 'kinetic', b: 'statement' },
  match: { a: 'title', b: 'screen' },
  beat: { a: 'kinetic', b: 'statement', c: 'stat' },
}

/** One transition, looping: scene A holds, the move runs, scene B holds. Decorative; its name is beside it. */
export function TransitionStage({ k, delay = 0 }) {
  const way = WAYS_IN[k]
  return (
    <div ref={restOffScreen} className="rwd-stage" data-t={k} style={{ '--d': `${delay}s` }} aria-hidden="true">
      <div className="rwd-layer rwd-a">
        <Scene kind={way.a} />
      </div>
      <div className="rwd-layer rwd-b">
        <Scene kind={way.b} />
      </div>
      {way.c && (
        <div className="rwd-layer rwd-c">
          <Scene kind={way.c} />
        </div>
      )}
      {k === 'splice' && <span className="rwd-splice-bar" />}
      {k === 'glitch' && <span className="rwd-glitch-fx" />}
      {k === 'match' && <span className="rwd-match-shape" />}
      {k === 'beat' && (
        <span className="rwd-beats">
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
    </div>
  )
}

/** One look's frame, fixed: the same scene in each look, for its card and page. */
export function LookStage({ look }) {
  return (
    <div ref={restOffScreen} className="rwd-look-stage" data-look={look} aria-hidden="true">
      <span className="rwd-look-n">02</span>
      <div className="rwd-look-sc">
        <p className="rwd-kicker">What it does</p>
        <p className="rwd-big">
          It reads the repo and <b>cuts</b> the video.
        </p>
      </div>
      <span className="rwd-look-fx" />
    </div>
  )
}
