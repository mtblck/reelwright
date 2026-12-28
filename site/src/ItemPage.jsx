import { Code } from './ui.jsx'
import { MotionToggle } from './Demos.jsx'
import { Thumb } from './Thumb.jsx'
import { useDemoMotion } from './motion.js'
import { ITEMS, itemById, kindOf } from './catalog.js'
import { demoFor } from './item-demo.jsx'
import { GUIDE, guidePath, itemPath, kindPath } from './routes.js'

const isCommand = (code) => /^(render|build)\.mjs\b/.test(code)

function Crumbs({ item, kind }) {
  return (
    <nav className="rw-crumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <a href={kindPath()}>Catalog</a>
        </li>
        <li>
          <a href={kindPath(kind.key)}>{kind.label}</a>
        </li>
        <li>
          <span aria-current="page">{item.name}</span>
        </li>
      </ol>
    </nav>
  )
}

/** What to say or type to get it: a line of story.json, or a command for the few that are scripts. */
function HowToUse({ item, kind }) {
  const command = isCommand(item.code)
  return (
    <section className="rw-item-sec" aria-labelledby="use-it">
      <h2 id="use-it" className="rw-item-h2">
        Use it
      </h2>
      <ol className="rw-use">
        <li>
          <p>
            {command
              ? 'Ask Claude for it in words, or run it yourself from the skill’s scripts:'
              : `Ask Claude for it in words (“use the ${item.name.toLowerCase()} ${kind.one.toLowerCase()}”), or add it to story.json yourself:`}
          </p>
          <Code code={item.code} label={command ? 'Copy command' : 'Copy line'} />
        </li>
        {command ? (
          <li>
            <p>The files land in the run folder beside the other cuts, with the same voice and music.</p>
          </li>
        ) : (
          <>
            <li>
              <p>Claude rebuilds the video. Only the lines that changed are voiced again.</p>
            </li>
            <li>
              <p>It checks a contact sheet of every scene before rendering the cuts.</p>
            </li>
          </>
        )}
      </ol>
    </section>
  )
}

function Reveals({ item }) {
  return (
    <section className="rw-item-sec" aria-labelledby="reveals">
      <h2 id="reveals" className="rw-item-h2">
        Reveals, one per phrase
      </h2>
      <ol className="rw-reveals">
        {item.reveals.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ol>
      <p className="rw-item-small">
        Props: <code translate="no">{item.props}</code> (* required)
      </p>
    </section>
  )
}

/** The item's own notes, or its kind's tips from the guide. */
function GuideNotes({ item, kind }) {
  const doc = GUIDE.find((g) => g.key === item.guide)
  return (
    <section className="rw-item-sec rw-from-guide" aria-labelledby="from-guide">
      <h2 id="from-guide" className="rw-item-h2">
        {item.notes ? 'Good to know' : 'From the guide'}
      </h2>
      <ul>
        {(item.notes ?? kind.tips).map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <a className="bk-more" href={guidePath(doc.key)}>
        Read {doc.title} in the guide
      </a>
    </section>
  )
}

function Aside({ item, kind, siblings }) {
  const pairs = (item.pairs ?? []).map(itemById).filter(Boolean)
  return (
    <aside className="rw-item-side" aria-label="More">
      {pairs.length > 0 && (
        <>
          <h2 className="rw-side-h">Pairs well with</h2>
          <ul className="rw-pairs">
            {pairs.map((p) => (
              <li key={p.id}>
                <a href={itemPath(p.id)}>
                  <span className="rw-card-kind">{kindOf(p.kind).one}</span>
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <h2 className="rw-side-h">More {kind.label.toLowerCase()}</h2>
      <ul className="rw-siblings">
        {siblings.map((s) => (
          <li key={s.id}>
            <a href={itemPath(s.id)} aria-current={s.id === item.id ? 'page' : undefined}>
              {s.name}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

function Pager({ item, kind, siblings }) {
  const at = siblings.indexOf(item)
  const prev = siblings[(at - 1 + siblings.length) % siblings.length]
  const next = siblings[(at + 1) % siblings.length]
  return (
    <nav className="rw-pager" aria-label={`Other ${kind.label.toLowerCase()}`}>
      <a href={itemPath(prev.id)} rel="prev">
        <span>Previous</span>
        {prev.name}
      </a>
      <a href={itemPath(next.id)} rel="next">
        <span>Next</span>
        {next.name}
      </a>
    </nav>
  )
}

/** One item: its demo, how to ask for it, the guide's notes, and its neighbors. */
export function ItemPage({ id }) {
  const [on, toggle, ref] = useDemoMotion()
  const item = itemById(id)
  const kind = kindOf(item.kind)
  const siblings = ITEMS.filter((i) => i.kind === item.kind)
  const demo = demoFor(item)
  return (
    <div ref={ref} className="rw-item rwd-sec" data-motion={on ? 'on' : 'off'}>
      <Crumbs item={item} kind={kind} />

      <div className="rw-item-grid">
        <div className="rw-item-main">
          <header className="rw-item-head">
            <p className="bk-kicker">{kind.one}</p>
            <h1 className="rw-h1 rw-h1-page">{item.name}</h1>
            <p className="bk-lead">{item.text}</p>
          </header>

          {demo ? (
            <figure className="rw-item-demo">
              {demo}
              <figcaption>
                A CSS impression of it, not a render.{' '}
                <MotionToggle on={on} onToggle={toggle} label="demo" />
              </figcaption>
            </figure>
          ) : (
            <div className="rw-item-demo">
              <Thumb item={item} />
            </div>
          )}

          {item.when && (
            <section className="rw-item-sec" aria-labelledby="when">
              <h2 id="when" className="rw-item-h2">
                When to use it
              </h2>
              <p>{item.when}</p>
            </section>
          )}

          <HowToUse item={item} kind={kind} />

          {item.reveals && <Reveals item={item} />}

          <GuideNotes item={item} kind={kind} />
        </div>

        <Aside item={item} kind={kind} siblings={siblings} />
      </div>

      <Pager item={item} kind={kind} siblings={siblings} />
    </div>
  )
}
