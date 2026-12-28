/** The guide's pages on changing a video: the story file, scenes, brand, sound, formats, the reference and notes. */
import { Code } from './ui.jsx'
import { guidePath, itemPath, kindPath } from './routes.js'
import { REPO, SKILL } from './links.js'
import { C, InCatalog, Table } from './guide-parts.jsx'

export function Story() {
  return (
    <>
      <p>
        One file describes the whole video, and the build reads it from the run folder. Most of it is optional: a story
        can be a list of scenes and nothing else.
      </p>
      <Code
        label="Copy example"
        code={`{
  "brandJson": "brand/brand.json",
  "look": "film",
  "voice": {"voice": "af_heart", "pronounce": {"SVG": "S V G"}},
  "music": {"mood": "bright", "volume": 0.2},
  "scenes": [
    {"type": "title", "bg": "paper", "say": ["Meet Inlay.", "It traces images into vector shapes that fit together."]}
  ]
}`}
      />
      <h2>Top level</h2>
      <Table
        label="Top-level fields"
        head={['Field', 'What it does']}
        rows={[
          [<C key="b">brandJson, brand</C>, <>Colors, fonts and logos. See <a href={guidePath('brand')}>Brand</a>.</>],
          [<C key="l">look</C>, <>The style over the whole video. See <a href={kindPath('looks')}>Looks</a>.</>],
          [<C key="v">voice</C>, <>Language, voice, speed, pronunciations, or your own recordings.</>],
          [<C key="m">music</C>, <>A mood, its volume, tempo and key, a tape-stop ending, or your own track.</>],
          [<C key="c">captions</C>, 'Burned-in captions: on in vertical, portrait and square by default.'],
          [<C key="s">sfx</C>, 'false turns the sound effects off.'],
          [<C key="bs">beatSync</C>, 'Cuts land on the beat and the video ends on a bar line (on by default).'],
          [<C key="sc">scenes</C>, <>The scenes, in order. See <a href={guidePath('scenes')}>Scenes and templates</a>.</>],
        ]}
      />
      <h2>On every scene</h2>
      <Table
        label="Fields on every scene"
        head={['Field', 'What it does']}
        rows={[
          [<C key="t">type</C>, <>One of the <a href={kindPath('scenes')}>18 scene types</a>.</>],
          [<C key="s">say</C>, 'A list of phrases. Each is voiced on its own and starts the scene’s next reveal.'],
          [<C key="b">bg</C>, 'paper, dark or brand. Alternate dark and paper so cuts read as cuts.'],
          [<C key="e">enter</C>, <>How it comes in. See <a href={kindPath('transitions')}>Transitions</a>.</>],
          [<C key="h">hold</C>, 'Extra seconds on screen.'],
          [<C key="k">keep</C>, <>6 or 15: the shortest cut it belongs in. See <a href={itemPath('formats/6s')}>short cuts</a>.</>],
          [<C key="c">chapter</C>, 'Its name in the YouTube chapters.'],
        ]}
      />
      <p>
        <C>*stars*</C> around words in on-screen text set them in the accent color. Mark one or two per scene.
      </p>
      <InCatalog kind="transitions" />
    </>
  )
}

export function Scenes() {
  return (
    <>
      <p>
        <C>say</C> is a list of phrases, and each phrase starts the scene’s next reveal: the title’s name on the first
        and its tagline on the second, each feature item on its own phrase, the end card’s button press on the second.
        Give a scene as many phrases as it has reveals. Every scene’s page in the catalog lists its reveals.
      </p>
      <h2>Rules the story follows</h2>
      <ul>
        <li>Words from the project: the README’s and site’s own phrases. No made-up numbers, users or quotes.</li>
        <li>60 to 90 spoken words, which comes out at 20 to 35 seconds. One idea per scene.</li>
        <li>On-screen text is shorter than the voice.</li>
        <li>Open cold: the first 1.5 seconds are the hook, before any logo.</li>
      </ul>
      <h2>Templates</h2>
      <Table
        label="Story templates"
        head={['Template', 'Scenes']}
        rows={[
          ['App launch, 25 to 35 s', 'statement → title → screen → features → stat → end'],
          ['Feature demo, 20 to 25 s', 'statement (“New”) → screen, the old way → screen, the feature → end'],
          ['Tool explainer, 20 to 30 s', 'statement → title → steps → screen → end'],
          ['Dev tool, 20 to 30 s', 'statement → terminal → code → stat, chart or features → end'],
          ['Hype, 20 to 30 s', 'kinetic → title → screen → kinetic, stacked and accelerating → reframe or stat → end'],
        ]}
      />
      <h2>The cursor</h2>
      <p>
        On <a href={itemPath('scenes/screen')}>screen</a> and <a href={itemPath('scenes/zoom-pan')}>zoom-pan</a> scenes, a
        cursor glides to one target per phrase and clicks it. Name the targets when capturing the app, with a{' '}
        <C>box</C> step, and the story can say “Export button” instead of coordinates.
      </p>
      <InCatalog kind="scenes" />
    </>
  )
}

export function Brand() {
  return (
    <>
      <p>A video wears the project’s own brand. It comes from one of three places, and later ones win:</p>
      <ol>
        <li>
          The live site or app, read by <C>brand.mjs</C> when there’s no brand kit: paper, ink, primary, accent and dark
          from the CSS, the heading and body faces, the favicon as the mark, and a wide header logo. It writes a swatch
          to check.
        </li>
        <li>
          A Logowright <C>brand.json</C>, pointed at with <C>brandJson</C>: colors by role, display and text faces, and
          the mark for light and dark scenes.
        </li>
        <li>
          <C>brand</C> in the story: overrides for any of it, such as <C>accent</C>, <C>display</C> or <C>logo</C>.
        </li>
      </ol>
      <p>
        Fonts are Google Fonts; a brand face that isn’t one is mapped to the closest that is. Colors that text wouldn’t
        read on are darkened.
      </p>
    </>
  )
}

export function Sound() {
  return (
    <>
      <p>
        Each phrase is voiced on its own by Kokoro, on the CPU. The music bed is written for each video to its exact
        length and dips to a third under the voice. Effects are placed for you.
      </p>
      <h2>Voice</h2>
      <Table
        label="Voice options"
        head={['Option', 'What it does']}
        rows={[
          [<C key="l">lang</C>, 'en-us (default), en-gb, es, fr, it, pt-br, hi, ja, zh. Write every line in it.'],
          [<C key="v">voice</C>, 'A Kokoro voice, af_heart by default.'],
          [<C key="s">speed</C>, '0.9 to 1.1. If the video runs long, cut words instead.'],
          [<C key="p">pronounce</C>, 'Respellings for names, acronyms and URLs. On-screen text is unchanged.'],
          [<C key="f">files</C>, 'A folder of your own recordings, one per phrase.'],
        ]}
      />
      <InCatalog kind="sound" />
    </>
  )
}

export function Formats() {
  return (
    <>
      <p>
        Square and vertical are the social cuts and render first; landscape is for the web. Each cut is laid out again
        from the same scenes for its shape, not cropped, and takes 40 to 60 seconds to render.
      </p>
      <h2>Short cuts</h2>
      <p>
        Mark scenes with <C>keep</C> and the same story builds a 6-second bumper and a 15-second ad beside the full one.
        Phrases keep their full length, so mark short scenes.
      </p>
      <h2>Before posting</h2>
      <p>
        Upload the <C>.srt</C> with the video so feeds can show it. For a vertical cut, render the safe-zone stills
        (<C>--safe tiktok</C>, <C>reels</C> or <C>shorts</C>) and keep words out of the shading.
      </p>
      <InCatalog kind="formats" />
    </>
  )
}

export function Reference() {
  return (
    <>
      <p>
        When you point at a video or page you like, Reelwright looks at it before writing the story.{' '}
        <C>reference.mjs</C> makes a contact sheet with a still from each shot, and measures its pace, whether shots
        change on hard cuts or moves, its tone and color.
      </p>
      <p>Claude then shows you a short note of what it will borrow, mapped onto Reelwright’s own pieces:</p>
      <Table
        label="Borrowing from a reference"
        head={['In the reference', 'In the story']}
        rows={[
          ['Pace', 'Phrase length; kinetic with stack and accelerate for fast; hold and zoom-pan for slow'],
          ['Cuts or moves', 'enter: cut or glitch for hard cuts; slide, push, whip, zoom, fade or match for moves'],
          ['Tone and color', 'bg across the scenes, how often the brand color fills one, the music mood'],
          ['Type', 'Big tight capitals: poster. Mono: terminal'],
          ['Texture', 'Grain: film. Grid lines: blueprint. Hand-made: paper or sketch. Tilted 3D: isometric'],
        ]}
      />
      <p>
        It borrows the style, never the material: no frames, footage, logos, words, music or people from the reference,
        and the build refuses any file that comes from it.
      </p>
    </>
  )
}

export function Notes() {
  return (
    <>
      <h2>Real screens, real words</h2>
      <p>
        A promo is only worth watching if it shows the thing. Reelwright captures the running app rather than drawing a
        mock-up, and writes from the README’s own phrases. Anything it isn’t sure of, a number or a pronunciation, it
        says so when it hands the video over.
      </p>
      <h2>Timed to the voice</h2>
      <p>
        The voice sets the pace. Each phrase is a separate clip, so the timeline knows to the frame when a word starts,
        and that is when its line, its feature or its button appears.
      </p>
      <h2>Edits are a line, not a redo</h2>
      <p>
        A video is a story file plus its media. Change a word or a scene and only the changed lines are voiced again; all
        three cuts re-render in about three minutes, with no tokens spent on the rendering.
      </p>
      <h2>Nothing to credit</h2>
      <p>
        The music is generated for each video and the sound effects ship with the skill, both CC0. Remotion, which
        renders the frames, is free for individuals and companies of up to three people; larger companies need a{' '}
        <a href="https://www.remotion.dev/license">Remotion license</a>.
      </p>
      <p className="bk-small">
        The reel on the overview is Reelwright’s own, made by running the plugin on its own repo. The code is{' '}
        <a href={`${REPO}/blob/main/LICENSE`}>MIT</a>; the Reelwright name and logos are not. The full reference is the
        skill’s own <a href={`${SKILL}/references/story.md`}>story.md</a>.
      </p>
    </>
  )
}
