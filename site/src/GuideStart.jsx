/** The guide's first pages: install, a first video, and how a run goes. */
import { useState } from 'react'
import { Code, Tabs } from './ui.jsx'
import { Passes } from './Overview.jsx'
import { INSTALL, PROMPT } from './content.js'
import { guidePath } from './routes.js'
import { C, Table } from './guide-parts.jsx'

// ── Start ───────────────────────────────────────────────────────────────────

const WAYS = [
  {
    key: 'cli',
    label: 'Claude Code',
    note: 'One command in any Claude Code session (2.1.275 or later). On older versions, run /plugin marketplace add mtblck/claude-marketplace first, then /plugin install reelwright@mtblck.',
    code: INSTALL,
  },
  {
    key: 'repo',
    label: 'A project repo',
    note: 'Commit this as .claude/settings.json (or merge it into yours). Everyone who opens the repo in Claude Code gets the plugin, including cloud sessions on claude.ai/code.',
    code: `{
  "extraKnownMarketplaces": {
    "mtblck": {
      "source": { "source": "github", "repo": "mtblck/claude-marketplace" },
      "autoUpdate": true
    }
  },
  "enabledPlugins": {
    "reelwright@mtblck": true
  }
}`,
  },
]

export function Install() {
  const [way, setWay] = useState('cli')
  const w = WAYS.find((x) => x.key === way)
  return (
    <>
      <p>Reelwright is a Claude Code plugin in the mtblck marketplace. Add it for yourself, or for everyone who works in a repo.</p>
      <Tabs tabs={WAYS} active={way} setActive={setWay} id="rw-way" label="Where to install" />
      <div id="rw-way-panel" role="tabpanel" aria-labelledby={`rw-way-${way}`}>
        <Code code={w.code} label="Copy code" />
        <p className="bk-note">{w.note}</p>
      </div>
      <h2>What it needs</h2>
      <p>No API keys and no editor. The first video in a session installs what it needs into a cache, in under a minute.</p>
      <Table
        label="What it needs"
        head={['Needs', 'Where it comes from']}
        rows={[
          ['Node 20+, FFmpeg, Python 3.9+', 'Preinstalled in Claude’s cloud sessions'],
          ['Network on first run', 'npm, PyPI, GitHub releases, Google Fonts'],
          [
            'Disk',
            <>
              About 700 MB in <C>~/.cache/reelwright</C>
            </>,
          ],
        ]}
      />
    </>
  )
}

const OUTPUTS = [
  ['<name>-square.mp4, -vertical.mp4, -landscape.mp4', 'The three cuts, 1080p, at −14 LUFS'],
  ['<name>.gif', 'For a README, under 5 MB'],
  ['<name>-poster.png', 'A still for the video’s poster frame'],
  ['.srt and .vtt beside each MP4', 'Subtitles to upload with the video'],
  ['story.json', 'The story, so any change is an edit, not a redo'],
]

export function FirstVideo() {
  return (
    <>
      <p>Open Claude Code in your project’s repo and ask:</p>
      <Code code={PROMPT} label="Copy prompt" />
      <p>
        Or ask for less: “a 20-second vertical for the new export feature”, “a GIF for the README”. If a video you like
        gives the style, point at it (see <a href={guidePath('reference')}>Matching a reference</a>). It uses the
        project’s Logowright <C>brand.json</C> when there is one, and reads the live site’s brand when there isn’t.
      </p>
      <h2>What you get</h2>
      <Table label="What you get" head={['File', 'What it is']} rows={OUTPUTS.map(([a, b]) => [<C key={a}>{a}</C>, b])} />
      <p>
        Claude tells you the video’s length, which story template it used, and anything it wasn’t sure of, like a
        number or a pronunciation.
      </p>
      <h2>Changing it</h2>
      <p>
        Ask for the change in words: a different line, another look, a scene cut. Claude edits <C>story.json</C> and
        rebuilds; only the lines that changed are voiced again, and all three cuts re-render in about three minutes.
      </p>
    </>
  )
}

// ── Making a video ──────────────────────────────────────────────────────────
export function How() {
  return (
    <>
      <Passes as="h2" />
      <h2>The checks between them</h2>
      <p>
        Before anything renders, Claude reads a contact sheet with one frame per scene, then <C>render.mjs check</C>{' '}
        measures every cut it will render. Anything marked <C>FIX</C> stops the render until it’s fixed:
      </p>
      <ul>
        <li>text under the cut’s smallest size (30 px vertical, 26 square and portrait, 22 landscape)</li>
        <li>text under WCAG contrast, 4.5:1, or 3:1 from 40 px up</li>
        <li>anything off the frame</li>
      </ul>
      <p>
        It also flags words where a vertical app’s buttons sit, and scenes too short to read. After the render, each MP4
        is checked to decode, have every frame, no black frames, and land at −14 LUFS.
      </p>
    </>
  )
}
