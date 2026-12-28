import { useLayoutEffect, useRef, useState } from 'react'
import { CAPTIONS, CUTS, DURATION, SCENES, clock, poster, sceneAt, video } from './reel.js'
import { Controls } from './ReelControls.jsx'
import { Tabs } from './ui.jsx'
import { useReelPlayer } from './useReelPlayer.js'

/**
 * The stage's size, and each cut's frame inside it: as wide as the stage
 * allows, no taller than most of the screen. All three share one center, like
 * the frames in the mark, so switching cuts reads as a reframe, not a swap.
 */
function useStage(stageRef) {
  const [stage, setStage] = useState(null)
  useLayoutEffect(() => {
    const el = stageRef.current
    const fit = () => {
      const W = el.clientWidth
      const H = Math.round(Math.min(window.innerHeight * 0.68, 620, W * 1.2))
      const frames = Object.fromEntries(
        CUTS.map((c) => {
          const w = Math.min(W, H * c.ar)
          return [c.key, { w: Math.round(w), h: Math.round(w / c.ar) }]
        }),
      )
      setStage({ H, frames })
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    window.addEventListener('resize', fit)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [stageRef])
  return stage
}

export function Reel({ children }) {
  const { videos, cut, shown, playing, muted, captions, failed, t, switchCut, seek, toggle, sound, toggleCaptions } =
    useReelPlayer('landscape')
  const c = CUTS.find((x) => x.key === cut)
  const stageRef = useRef(null)
  const stage = useStage(stageRef)
  const box = stage?.frames[cut] ?? {}

  const scene = sceneAt(t)

  return (
    <section id="reel" className="bk-section rw-reel" aria-labelledby="reel-title">
      <p className="bk-kicker">The reel</p>
      <h2 id="reel-title" className="bk-h2">
        One story, <em>three</em> cuts
      </h2>
      <p className="bk-lead">
        Every cut is rendered from the same scenes, laid out again for its shape, not cropped. Switch cuts while it
        plays and it keeps its place. Pick a scene on the timeline to see what the story said there.
      </p>

      <Tabs
        tabs={CUTS}
        active={cut}
        setActive={switchCut}
        id="rw-cut"
        label="Cut"
        render={(x) => (
          <>
            <i className={`rw-glyph rw-glyph-${x.key}`} aria-hidden="true" />
            {x.label} <span className="rw-ratio">{x.ratio}</span>
          </>
        )}
      />
      <div id="rw-cut-panel" role="tabpanel" aria-labelledby={`rw-cut-${cut}`} className="rw-stage-wrap">
        <div className="rw-stage" ref={stageRef} style={{ height: stage?.H }}>
          {stage &&
            CUTS.filter((x) => x.key !== cut).map((x) => (
              <span
                key={x.key}
                className="rw-ghost"
                aria-hidden="true"
                style={{ width: stage.frames[x.key].w, height: stage.frames[x.key].h }}
              >
                <span>{x.ratio}</span>
              </span>
            ))}
          <div className="rw-frame" style={{ width: box.w, height: box.h }}>
            {CUTS.map((x) => (
              <video
                key={x.key}
                ref={(el) => {
                  videos.current[x.key] = el
                }}
                src={video(x.key)}
                poster={poster(x.key)}
                playsInline
                // The poster stands in until someone plays it, so nothing loads before that
                // (the reel is below the fold and plays only on a click).
                preload="none"
                data-on={x.key === shown || undefined}
                aria-hidden={x.key === shown ? undefined : true}
                tabIndex={-1}
                aria-label={`Reelwright's promo, ${x.label.toLowerCase()} cut`}
              >
                <track kind="captions" src={CAPTIONS} srcLang="en" label="English" />
              </video>
            ))}
            <Controls
              playing={playing}
              muted={muted}
              captions={captions}
              onToggle={toggle}
              onSound={sound}
              onCaptions={toggleCaptions}
              className="rw-controls-over"
            />
          </div>
        </div>
        <p role="status" className="rw-cut-note rw-failed">
          {failed ? 'The video didn’t load. Try again, or download the MP4 below.' : ''}
        </p>
        <p className="rw-cut-note">
          <strong>
            {c.w} × {c.h}
          </strong>{' '}
          · {c.use} ·{' '}
          <a href={video(cut)} download>
            Download the MP4
          </a>
        </p>
      </div>

      <div className="rw-timeline">
        <div className="rw-ruler" aria-hidden="true">
          {[0, 5, 10, 15, 20, 25].map((s) => (
            <span key={s} style={{ left: `${(s / DURATION) * 100}%` }}>
              {clock(s).slice(0, 5)}
            </span>
          ))}
        </div>
        <ol className="rw-track" aria-label="Scenes">
          {SCENES.map((s) => (
            <li key={s.n} style={{ flexGrow: s.end - s.start }}>
              <button
                type="button"
                className="rw-clip"
                data-bg={s.bg}
                aria-current={scene.n === s.n ? 'step' : undefined}
                onClick={() => seek(s)}
                aria-label={`${String(s.n).padStart(2, '0')} ${s.type}: scene ${s.n}, from ${s.start.toFixed(1)} seconds, ${s.screen}`}
              >
                <img src={s.still} alt="" width="480" height="270" loading="lazy" decoding="async" />
                <span className="rw-clip-label">
                  {String(s.n).padStart(2, '0')} <b>{s.type}</b>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <span className="rw-playhead" aria-hidden="true" style={{ left: `${Math.min(t / DURATION, 1) * 100}%` }}>
          <span>{clock(t)}</span>
        </span>
      </div>

      <div className="rw-script">
        <div className="rw-script-head">
          <span>
            Scene {String(scene.n).padStart(2, '0')} · <code translate="no">{scene.type}</code>
          </span>
          <span>
            {clock(scene.start)} – {clock(scene.end)}
          </span>
        </div>
        <div className="rw-script-body">
          <div>
            <p className="rw-script-label">On screen</p>
            <p className="rw-script-screen">{scene.screen}</p>
          </div>
          <div>
            <p className="rw-script-label">The voice reads</p>
            <ol className="rw-say">
              {scene.say.map((line) => (
                <li key={line}>“{line}”</li>
              ))}
            </ol>
          </div>
        </div>
        <p className="rw-script-foot">
          Each phrase is voiced on its own and starts the scene’s next reveal. Six scenes, 54 words, 26.7 seconds.
        </p>
      </div>
      {children}
    </section>
  )
}

