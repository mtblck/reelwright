import { useCallback, useEffect, useRef, useState } from 'react'

/** Where a cut rests before anyone presses play: "Voiced. Scored. Synced.", the frame the posters show. */
export const STILL_T = 15

/** The moments a video's state changes without its frames moving. */
const FOLLOW = ['play', 'pause', 'ended', 'seeked', 'volumechange']

/**
 * Playback for the reel's stacked <video>s, one per cut (Reel.jsx).
 *
 * Nothing loads until someone plays (the videos are preload="none" and the
 * posters stand in), so before the first play a cut switch only swaps which
 * poster shows, and the playhead stays on the posters' moment. Once playing,
 * switching seeks the next cut to the same moment while the current one stays
 * on screen, and swaps them only once that frame is decoded: no blank, no flash.
 */
export function useReelPlayer(initial) {
  const videos = useRef({})
  const [cut, setCut] = useState(initial)
  const [shown, setShown] = useState(initial)
  const shownRef = useRef(initial)
  const started = useRef(false)
  const switching = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [captions, setCaptions] = useState(false)
  const [failed, setFailed] = useState(false)
  const [t, setT] = useState(STILL_T)
  const active = () => videos.current[shownRef.current]

  // The playhead and the controls follow whichever cut is on screen.
  const sync = useCallback(() => {
    const v = videos.current[shownRef.current]
    if (!v || !started.current) return
    setT(v.currentTime)
    setPlaying(!v.paused)
    setMuted(v.muted)
  }, [])
  useEffect(() => {
    const all = Object.values(videos.current).filter(Boolean)
    for (const v of all) for (const name of FOLLOW) v.addEventListener(name, sync)
    return () => {
      for (const v of all) for (const name of FOLLOW) v.removeEventListener(name, sync)
    }
  }, [sync])
  // Between those events only a playing video moves, so only it needs a frame loop.
  useEffect(() => {
    if (!playing) return
    let raf = requestAnimationFrame(function tick() {
      sync()
      raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [playing, sync])

  // Every cut gets the choice, so captions stay on through a switch.
  useEffect(() => {
    for (const v of Object.values(videos.current)) {
      if (v?.textTracks[0]) v.textTracks[0].mode = captions ? 'showing' : 'disabled'
    }
  }, [captions])

  const show = (key) => {
    videos.current[key].muted = active().muted
    shownRef.current = key
    setShown(key)
    sync()
  }

  /** A video that failed once stays failed until it's loaded again. */
  const revive = (v) => {
    setFailed(false)
    if (v.error) v.load()
  }

  const play = (v) => {
    started.current = true
    revive(v)
    // A pause or a cut switch interrupts a play too; only a video that can't load or decode is a failure.
    v.play().catch((error) => error.name !== 'AbortError' && setFailed(true))
  }

  const switchCut = (key) => {
    if (key === cut) return
    setCut(key)
    revive(videos.current[key])
    const id = ++switching.current
    const from = active()
    const to = videos.current[key]
    // Back to the cut still on screen, before the other one arrived.
    if (to === from) return
    // Nothing has loaded yet: the next cut's poster is the same moment.
    if (!started.current) return show(key)
    to.preload = 'auto'
    // A cut that can't load: say so, and stay on the one still showing.
    const giveUp = () => {
      if (id !== switching.current) return
      setFailed(true)
      setCut(shownRef.current)
    }
    to.addEventListener('error', giveUp, { once: true })
    const swap = () => {
      to.removeEventListener('error', giveUp)
      if (id !== switching.current) return
      // Read now, not at the click: the next cut may have taken a while to load.
      // It starts before it's shown, so the controls never see it paused.
      if (!from.paused) to.play().catch(() => {})
      show(key)
      from.pause()
    }
    const seekTo = () => {
      to.currentTime = from.currentTime + (from.paused ? 0 : 0.15)
      to.addEventListener('seeked', () => (to.readyState >= 2 ? swap() : to.addEventListener('canplay', swap, { once: true })), { once: true })
    }
    if (to.readyState >= 1) seekTo()
    else to.addEventListener('loadedmetadata', seekTo, { once: true })
  }

  const seek = (s) => {
    const v = active()
    started.current = true
    revive(v)
    v.currentTime = s.start + 0.05
    setT(s.start + 0.05)
    if (v.paused) play(v)
  }
  const toggle = () => {
    const v = active()
    if (v.paused) play(v)
    else v.pause()
  }
  const sound = () => {
    const v = active()
    v.muted = !v.muted
    setMuted(v.muted)
    if (!v.muted && v.paused) play(v)
  }

  const toggleCaptions = () => setCaptions((on) => !on)

  return { videos, cut, shown, playing, muted, captions, failed, t, switchCut, seek, toggle, sound, toggleCaptions }
}
