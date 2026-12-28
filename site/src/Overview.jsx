/**
 * The overview: the page that sells the plugin. A hero, the reel, then one short
 * look at each part of the catalog (looks, transitions, scenes), how it works,
 * and the install. Each section is a taste with a link to where the rest lives,
 * so this page stays short while the catalog and guide carry the detail.
 */
import { useEffect, useRef } from 'react'
import { Reel } from './Reel.jsx'
import { Code } from './ui.jsx'
import { LookStage, MotionToggle, TransitionStage } from './Demos.jsx'
import { MiniDemo } from './MiniDemos.jsx'
import { useDemoMotion } from './motion.js'
import { ITEM_DEMOS } from './demo-keys.js'
import { INSTALL, PASSES, PROMPT } from './content.js'
import { ITEMS, itemById } from './catalog.js'
import { guidePath, itemPath, kindPath } from './routes.js'
import { REPO } from './links.js'

// ── Hero ────────────────────────────────────────────────────────────────────
/** The page's own card color behind the diagram, per theme, so it sits in the page rather than on it. */
const DIAGRAM_BG = { dark: '#112322', light: '#ece7dc' }

/**
 * How Reelwright works, as a small machine: an isogram (mtblck/isogram) in its
 * own look, recolored from the brand kit. The script is
 * public/reelwright.isogram.js, built from
 * src/diagram.isogram.js with isogram's build.py.
 * Attributes go on by hand: React would set them as properties, and the
 * element's are read-only.
 */
function HeroDiagram({ theme }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.setAttribute('look', 'reel')
    el.setAttribute('theme', theme)
    el.setAttribute('background', DIAGRAM_BG[theme] ?? DIAGRAM_BG.dark)
  }, [theme])
  return (
    <figure className="rw-hero-art">
      <iso-gram ref={ref} name="reelwright" fig="1" />
      <figcaption>
        What happens when you ask for a video. The step bars, or the arrow keys, go one step at a time.
      </figcaption>
    </figure>
  )
}

function Hero({ theme }) {
  return (
    <section id="top" className="rw-hero rw-hero-side" aria-labelledby="title">
      <div className="rw-hero-text">
        <p className="bk-kicker">A Claude Code plugin</p>
        <h1 id="title" className="rw-h1">
          Promo videos, <em>cut</em> from your repo.
        </h1>
        <p className="bk-lead">
          Ask Claude for a launch video. It reads the README, captures the running app, writes a short story in your
          own words, and voices it. The music is written to the video’s length, every reveal lands on its spoken word,
          and you get square, vertical and landscape cuts, a GIF and a poster.
        </p>
        <p className="bk-actions">
          <a className="bk-button" href={guidePath('install')}>
            Install it
          </a>
          <a className="bk-more" href={kindPath()}>
            Browse the catalog
          </a>
        </p>
        <ul className="rw-facts" aria-label="At a glance">
          <li>No API keys</li>
          <li>No editor</li>
          <li>Voice and music made on the CPU</li>
          <li>MIT</li>
        </ul>
      </div>
      <HeroDiagram theme={theme} />
    </section>
  )
}

/** A section's heading row: kicker, title and lead on the left, its "see all" link on the right. */
function Head({ id, kicker, title, lead, href, more }) {
  return (
    <div className="rw-ov-head">
      <div>
        <p className="bk-kicker">{kicker}</p>
        <h2 id={id} className="bk-h2">
          {title}
        </h2>
        {lead && <p className="bk-lead">{lead}</p>}
      </div>
      <a className="bk-more rw-ov-more" href={href}>
        {more}
      </a>
    </div>
  )
}

/**
 * A row of cards, each a moving picture with its name and one line, linking to
 * its catalog page. All three overview sections use it, so they share one
 * card size; on a phone it becomes a sideways scroll with the next card peeking in.
 */
function Cards({ ids, picture, label }) {
  return (
    <ul className="rw-ov-cards" aria-label={label}>
      {ids.map((id, i) => {
        const item = itemById(id)
        return (
          <li key={id}>
            <a href={itemPath(id)} className="rw-ov-card">
              {picture(item, i)}
              <span className="rw-ov-card-name">{item.name}</span>
              <span className="rw-ov-card-text">{item.summary}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

// ── Looks ───────────────────────────────────────────────────────────────────
const LOOK_IDS = ITEMS.filter((i) => i.kind === 'looks').map((i) => i.id)

function Looks() {
  const [on, toggle, ref] = useDemoMotion()
  return (
    <section ref={ref} className="bk-section rwd-sec" data-motion={on ? 'on' : 'off'} aria-labelledby="ov-looks">
      <Head
        id="ov-looks"
        kicker="Looks"
        title={
          <>
            Same story, <em>eight</em> looks
          </>
        }
        lead="One word re-skins the whole video without touching a scene: type, color, grain and cuts. Here is the same frame in each."
        href={kindPath('looks')}
        more="All the looks"
      />
      <MotionToggle on={on} onToggle={toggle} label="demos" />
      <Cards ids={LOOK_IDS} label="Looks" picture={(item) => <LookStage look={item.key} />} />
    </section>
  )
}

// ── Transitions ─────────────────────────────────────────────────────────────
const TRANSITION_IDS = ['slide', 'splice', 'push', 'mask', 'whip', 'glitch', 'match', 'cut'].map(
  (k) => `transitions/${k}`,
)

function Transitions() {
  const [on, toggle, ref] = useDemoMotion()
  const count = ITEMS.filter((i) => i.kind === 'transitions').length
  return (
    <section ref={ref} className="bk-section rwd-sec" data-motion={on ? 'on' : 'off'} aria-labelledby="ov-transitions">
      <Head
        id="ov-transitions"
        kicker="Transitions"
        title={
          <>
            Cuts that <em>land</em>
          </>
        }
        lead={`${count} ways from one scene to the next, each landing on the beat of the music. The look picks one for you; a scene can ask for its own. These are CSS impressions, not renders.`}
        href={kindPath('transitions')}
        more={`All ${count} transitions`}
      />
      <MotionToggle on={on} onToggle={toggle} label="transitions" />
      <Cards
        ids={TRANSITION_IDS}
        label="Transitions"
        picture={(item, i) => <TransitionStage k={item.key} delay={(i % 4) * 0.42} />}
      />
    </section>
  )
}

// ── Scenes ──────────────────────────────────────────────────────────────────
const SCENE_IDS = ['scenes/zoom-pan', 'scenes/terminal', 'scenes/before-after', 'scenes/kinetic']

function Scenes() {
  const [on, toggle, ref] = useDemoMotion()
  const count = ITEMS.filter((i) => i.kind === 'scenes').length
  return (
    <section ref={ref} className="bk-section rwd-sec" data-motion={on ? 'on' : 'off'} aria-labelledby="ov-scenes">
      <Head
        id="ov-scenes"
        kicker="Scenes"
        title={
          <>
            Scenes that <em>prove</em> it
          </>
        }
        lead={`${count} scene types, from a camera that eases across your app to a terminal typing a real command. Each phrase the voice says starts the scene’s next reveal.`}
        href={kindPath('scenes')}
        more={`All ${count} scenes`}
      />
      <MotionToggle on={on} onToggle={toggle} label="demos" />
      <Cards ids={SCENE_IDS} label="Scenes" picture={(item) => <MiniDemo name={ITEM_DEMOS[item.id]} />} />
    </section>
  )
}

// ── How it works ────────────────────────────────────────────────────────────
export function Passes({ as: Heading = 'h3' }) {
  return (
    <ol className="rw-passes">
      {PASSES.map((p) => (
        <li key={p.name} data-bg={p.bg}>
          <p className="rw-pass-tc" aria-hidden="true">
            {p.tc}
          </p>
          <Heading className="rw-pass-name">{p.name}</Heading>
          <p className="rw-pass-text">{p.text}</p>
        </li>
      ))}
    </ol>
  )
}

function How() {
  return (
    <section className="bk-section" aria-labelledby="ov-how">
      <Head
        id="ov-how"
        kicker="How it works"
        title="From repo to reel in four passes"
        lead="No API keys and no editor. It runs in Claude’s cloud sessions as they are, after about 700 MB of cached downloads on first use."
        href={guidePath('how')}
        more="Read how it works"
      />
      <Passes />
    </section>
  )
}

// ── Install ─────────────────────────────────────────────────────────────────
function Install() {
  return (
    <section className="bk-section rw-band" aria-labelledby="ov-install">
      <div className="rw-band-text">
        <p className="bk-kicker">Install</p>
        <h2 id="ov-install" className="bk-h2">
          Your first reel in <em>one</em> prompt
        </h2>
        <p className="bk-lead">
          Square, vertical and landscape MP4s, a README GIF, a poster frame and the story file, so any edit is a line
          change and a re-render.
        </p>
      </div>
      <ol className="rw-band-steps">
        <li>
          <p className="rw-band-label">In any Claude Code session</p>
          <Code code={INSTALL} label="Copy command" />
        </li>
        <li>
          <p className="rw-band-label">Then, in your project</p>
          <Code code={PROMPT} label="Copy prompt" />
        </li>
        <li className="rw-band-links">
          <a className="bk-more" href={guidePath('install')}>
            Install for a whole team
          </a>
          <a className="bk-more" href={REPO}>
            Source on GitHub
          </a>
        </li>
      </ol>
    </section>
  )
}

export function Overview({ theme }) {
  return (
    <>
      <Hero theme={theme} />
      <Reel>
        <p className="rw-ov-after">
          <a className="bk-more" href={kindPath('formats')}>
            Every format and length
          </a>
        </p>
      </Reel>
      <Looks />
      <Transitions />
      <Scenes />
      <How />
      <Install />
    </>
  )
}
