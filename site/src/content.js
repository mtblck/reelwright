/** Words the overview and the guide both use. */

export const PASSES = [
  {
    name: 'Gather',
    tc: '00:00',
    bg: 'dark',
    text: 'The README, the site’s own copy, real numbers and the brand. Then the app itself: Claude builds and starts it, and capture.mjs records screenshots and a screen clip of it doing its one job with Playwright.',
  },
  {
    name: 'Story',
    tc: '00:05',
    bg: 'paper',
    text: 'Five to seven scenes in story.json, 60 to 90 spoken words. The words come from the project, never invented numbers or quotes, and the screen says less than the voice.',
  },
  {
    name: 'Build',
    tc: '00:15',
    bg: 'brand',
    text: 'Each phrase is voiced on its own with Kokoro, on the CPU. The timeline puts every reveal where its phrase starts, and music.mjs writes a bed to the exact length.',
  },
  {
    name: 'Render',
    tc: '00:22',
    bg: 'accent',
    text: 'Remotion renders all three shapes from the same scenes after Claude checks a contact sheet. FFmpeg mixes, normalizes the loudness and makes the GIF.',
  },
]

export const INSTALL = '/plugin install reelwright --marketplace mtblck/claude-marketplace'
export const PROMPT = 'Make a 30-second launch video for this app'
