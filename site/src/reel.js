/**
 * Reelwright's own promo reel: the story it was rendered from (story.json in
 * the run folder) and where each scene starts in the rendered cuts.
 *
 * The start times are measured from the rendered video, not computed: the
 * voice sets each scene's length, so they change only when the story does.
 * Re-measure them (a frame a half-second, `ffmpeg -vf fps=2,tile`) after a
 * new render with a different story.
 */
const R = '/skills/reelwright'

export const DURATION = 26.7

export const CUTS = [
  { key: 'vertical', label: 'Vertical', ratio: '9:16', ar: 9 / 16, w: 1080, h: 1920, use: 'Reels, Shorts, TikTok, Stories' },
  { key: 'square', label: 'Square', ratio: '1:1', ar: 1, w: 1080, h: 1080, use: 'Feeds on Instagram, LinkedIn, X' },
  { key: 'landscape', label: 'Landscape', ratio: '16:9', ar: 16 / 9, w: 1920, h: 1080, use: 'Your site, YouTube, a README' },
]

export const video = (cut) => `${R}/video/reelwright-${cut}.mp4`
/** The voice-over, one file for every cut. Re-time it with SCENES after a new render. */
export const CAPTIONS = `${R}/video/reelwright.en.vtt`
export const poster = (cut) => `${R}/img/poster-${cut}.webp`

/** One entry per scene of story.json, in order. `screen` is what it shows; `say` is what the voice reads. */
export const SCENES = [
  {
    start: 0,
    type: 'kinetic',
    bg: 'dark',
    screen: 'You built it. Now show it.',
    say: ['You built it.', 'Now show it.'],
  },
  {
    start: 2.8,
    type: 'title',
    bg: 'paper',
    screen: 'Reelwright · Promo videos, cut from your repo.',
    say: ['Meet Reelwright.', 'Promo videos, cut from your repo.'],
  },
  {
    start: 6.6,
    type: 'screen',
    bg: 'dark',
    screen: 'Claude writes the story.',
    say: ['Claude reads your repo, and writes the story.'],
  },
  {
    start: 10.7,
    type: 'kinetic',
    bg: 'brand',
    screen: 'Voiced. Scored. Synced.',
    say: ['Every line gets a voice.', 'The music is written to fit.', 'And every reveal lands on its word.'],
  },
  {
    start: 16.6,
    type: 'reframe',
    bg: 'dark',
    screen: 'One story. Three cuts.',
    say: ['Vertical.', 'Square.', 'Landscape.', 'One story, three cuts.'],
  },
  {
    start: 21.8,
    type: 'end',
    bg: 'paper',
    screen: 'Get the plugin · github.com/mtblck/reelwright',
    say: ['Reelwright, for Claude Code.', 'Free, on GitHub.'],
  },
].map((s, i, all) => ({ ...s, n: i + 1, end: all[i + 1]?.start ?? DURATION, still: `${R}/img/scene-${i + 1}.webp` }))

export const sceneAt = (t) => SCENES.findLast((s) => t >= s.start) ?? SCENES[0]

export const clock = (t) => {
  const s = Math.max(0, t)
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${(s % 60).toFixed(1).padStart(4, '0')}`
}
