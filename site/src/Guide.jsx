/**
 * The guide: how to install Reelwright, make a video and change it. Its words
 * follow the plugin's own docs (SKILL.md and references/story.md in
 * mtblck/reelwright); the reference pages link into the catalog for the
 * details of each look, scene and format.
 */
import { GUIDE, guidePath } from './routes.js'
import { FirstVideo, How, Install } from './GuideStart.jsx'
import { Brand, Formats, Notes, Reference, Scenes, Sound, Story } from './GuideMaking.jsx'

const DOCS = {
  install: Install,
  'first-video': FirstVideo,
  how: How,
  story: Story,
  scenes: Scenes,
  brand: Brand,
  sound: Sound,
  formats: Formats,
  reference: Reference,
  notes: Notes,
}

export function GuidePage({ doc }) {
  const at = GUIDE.findIndex((g) => g.key === doc)
  const page = GUIDE[at]
  const prev = GUIDE[at - 1]
  const next = GUIDE[at + 1]
  const groups = [...new Set(GUIDE.map((g) => g.group))]
  const Body = DOCS[doc]
  return (
    <div className="rw-guide">
      <nav className="rw-guide-nav" aria-label="Guide">
        {groups.map((group) => (
          <div key={group}>
            <p className="rw-guide-group">{group}</p>
            <ul>
              {GUIDE.filter((g) => g.group === group).map((g) => (
                <li key={g.key}>
                  <a href={guidePath(g.key)} aria-current={g.key === doc ? 'page' : undefined}>
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <article className="rw-guide-doc">
        <p className="bk-kicker">Guide · {page.group}</p>
        <h1 className="rw-h1 rw-h1-page">{page.title}</h1>
        <p className="bk-lead">{page.description}</p>
        <div className="rw-prose">
          <Body />
        </div>
        <nav className="rw-pager" aria-label="Guide pages">
          {prev ? (
            <a href={guidePath(prev.key)} rel="prev">
              <span>Previous</span>
              {prev.title}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={guidePath(next.key)} rel="next">
              <span>Next</span>
              {next.title}
            </a>
          )}
        </nav>
      </article>
    </div>
  )
}
