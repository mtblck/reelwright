/**
 * The catalog's small demos: captions, the camera, the terminal and so on.
 * Like the tiles in Demos.jsx they are CSS pictures of a render, and each one
 * rests while it's off screen (motion.js).
 */
import { Scene } from './Demos.jsx'
import { restOffScreen } from './motion.js'

const CAPTION_WORDS = ['Every', 'reveal', 'lands', 'on', 'its', 'word.']

function CaptionsDemo() {
  return (
    <div ref={restOffScreen} className="rwd-vert" aria-hidden="true">
      <div className="rwd-layer">
        <Scene kind="screen" />
      </div>
      <span className="rwd-safe rwd-safe-top">Caption</span>
      <span className="rwd-safe rwd-safe-rail">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="rwd-safe rwd-safe-bottom">Buttons</span>
      <p className="rwd-captions">
        {CAPTION_WORDS.map((w, i) => (
          <span key={w} style={{ '--i': i }}>
            {w}
          </span>
        ))}
      </p>
    </div>
  )
}

function CameraDemo() {
  return (
    <div ref={restOffScreen} className="rwd-mini" aria-hidden="true">
      <div className="rwd-pan">
        <div className="rwd-shot">
          <div className="rwd-chrome">
            <i />
            <i />
            <i />
            <span>app.example.com/reports</span>
          </div>
          <div className="rwd-shot-ui">
            <div className="rwd-side">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="rwd-shot-main">
              <i className="rwd-w40" />
              <div className="rwd-chart">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="rwd-rows">
                {[0, 1, 2, 3].map((n) => (
                  <span key={n}>
                    <i />
                    <i />
                    <i />
                  </span>
                ))}
              </div>
              <span className="rwd-target">Export</span>
            </div>
          </div>
        </div>
        <span className="rwd-cursor" />
      </div>
    </div>
  )
}

function TerminalDemo() {
  return (
    <div ref={restOffScreen} className="rwd-mini" aria-hidden="true">
      <div className="rwd-term">
        <div className="rwd-term-head">Terminal</div>
        <pre>
          <span className="rwd-type">
            <b>$</b> reelwright build ./run
          </span>
          <span className="rwd-out rwd-o1">voiced 9 phrases · 26.7s</span>
          <span className="rwd-out rwd-o2">music: cinematic, 72 bpm</span>
          <span className="rwd-out rwd-o3 rwd-lit">3 cuts rendered ✓</span>
        </pre>
      </div>
    </div>
  )
}

function ProofDemo() {
  return (
    <div ref={restOffScreen} className="rwd-mini" aria-hidden="true">
      <div className="rwd-ba">
        <div className="rwd-ba-before">
          <span>Before</span>
        </div>
        <div className="rwd-ba-after">
          <span>After</span>
        </div>
        <i className="rwd-ba-line" />
      </div>
    </div>
  )
}

function TrailerDemo() {
  return (
    <div ref={restOffScreen} className="rwd-mini" aria-hidden="true">
      <div className="rwd-trailer">
        <span className="rwd-beat-word rwd-bw1">Read.</span>
        <span className="rwd-beat-word rwd-bw2">Write.</span>
        <span className="rwd-beat-word rwd-bw3">Cut.</span>
        <span className="rwd-stinger">One command.</span>
      </div>
    </div>
  )
}

function SoundDemo() {
  return (
    <div ref={restOffScreen} className="rwd-mini" aria-hidden="true">
      <div className="rwd-eq">
        {Array.from({ length: 28 }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>
    </div>
  )
}

const LENGTHS = [
  { label: '6 s', keep: [0, 5], blocks: 2 },
  { label: '15 s', keep: [0, 1, 5], blocks: 3 },
  { label: '27 s', keep: [0, 1, 2, 3, 4, 5], blocks: 6 },
]

function LengthDemo() {
  return (
    <div ref={restOffScreen} className="rwd-lengths" aria-hidden="true">
      {LENGTHS.map((l) => (
        <div key={l.label} className="rwd-len">
          <span className="rwd-len-label">{l.label}</span>
          <span className="rwd-len-track">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <i key={n} data-keep={l.keep.includes(n) || undefined} />
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}

const MINI = {
  captions: CaptionsDemo,
  camera: CameraDemo,
  terminal: TerminalDemo,
  proof: ProofDemo,
  trailer: TrailerDemo,
  sound: SoundDemo,
  lengths: LengthDemo,
}

/** One of the small demos, by name (see demo-keys.js for which item shows which). */
export function MiniDemo({ name }) {
  const Demo = MINI[name]
  return <Demo />
}
