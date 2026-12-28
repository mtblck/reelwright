/**
 * The catalog: everything Reelwright can put in a video. One page lists it all
 * (or one kind), and every item has its own page (ItemPage.jsx).
 */
import { MotionToggle } from './Demos.jsx'
import { Thumb } from './Thumb.jsx'
import { useDemoMotion } from './motion.js'
import { ITEMS, KINDS, kindOf } from './catalog.js'
import { itemPath, kindPath } from './routes.js'

function KindNav({ current }) {
  const counts = Object.fromEntries(KINDS.map((k) => [k.key, ITEMS.filter((i) => i.kind === k.key).length]))
  return (
    <nav className="rw-kinds" aria-label="Kinds">
      <ul>
        <li>
          <a href={kindPath()} aria-current={!current ? 'page' : undefined}>
            All <span>{ITEMS.length}</span>
          </a>
        </li>
        {KINDS.map((k) => (
          <li key={k.key}>
            <a href={kindPath(k.key)} aria-current={current === k.key ? 'page' : undefined}>
              {k.label} <span>{counts[k.key]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Card({ item }) {
  return (
    <li className="rw-card">
      <a href={itemPath(item.id)}>
        <Thumb item={item} />
        <span className="rw-card-text">
          <span className="rw-card-kind">{kindOf(item.kind).one}</span>
          <span className="rw-card-name">{item.name}</span>
          <span className="rw-card-summary">{item.summary}</span>
        </span>
      </a>
    </li>
  )
}

/** The whole catalog, or one kind of it. */
export function CatalogIndex({ kind }) {
  const [on, toggle, ref] = useDemoMotion()
  const k = kind && kindOf(kind)
  const kinds = k ? [k] : KINDS
  return (
    <div ref={ref} className="rw-cat rwd-sec" data-motion={on ? 'on' : 'off'}>
      <header className="rw-page-head">
        <p className="bk-kicker">Catalog</p>
        <h1 className="rw-h1 rw-h1-page">{k ? k.label : 'Everything it can put in a video'}</h1>
        <p className="bk-lead">
          {k
            ? k.lead
            : 'Every look, transition, scene, sound and format, one card each. Open one for its demo, the line that asks for it, and when to use it.'}
        </p>
      </header>
      <div className="rw-cat-bar">
        <KindNav current={kind} />
        <MotionToggle on={on} onToggle={toggle} label="demos" />
      </div>
      {kinds.map((kk) => (
        <section key={kk.key} className="rw-cat-group" aria-labelledby={`kind-${kk.key}`}>
          {!k && (
            <h2 id={`kind-${kk.key}`} className="rw-cat-h2">
              <a href={kindPath(kk.key)}>{kk.label}</a>
            </h2>
          )}
          {k && (
            <h2 id={`kind-${kk.key}`} className="rw-visually-hidden">
              {kk.label}
            </h2>
          )}
          <ul className="rw-cards">
            {ITEMS.filter((i) => i.kind === kk.key).map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </ul>
        </section>
      ))}
      <p className="rw-cat-note">
        The moving pictures here are CSS impressions of what the renderer does, not renders: the real thing is
        Remotion at 1080p with a voice over it.
      </p>
    </div>
  )
}
