/**
 * What only one catalog page says: `when` (when to reach for the item) and
 * `notes` (two or three facts about it), keyed by 'kind/key'. Item pages show
 * these in place of the kind's shared tips, so no two pages read the same.
 *
 * Like catalog.js, the facts come from the plugin's own docs
 * (skills/reelwright/references/story.md and SKILL.md in mtblck/reelwright):
 * when the plugin changes, change them here.
 */
export const NOTES = {
  // Looks
  'looks/clean': {
    when: 'Most videos. Pick it when the product and the words should carry the video, with nothing laid over them.',
    notes: [
      'It is what you get when story.json names no look at all.',
      'Film, paper and sketch MP4s run two to three times its size, because grain and boil don’t compress.',
      'Slide is its default cut; any scene can still ask for its own enter.',
    ],
  },
  'looks/film': {
    when: 'A launch film or a hype cut that should feel shot rather than built, especially on mostly dark scenes.',
    notes: [
      'A reference with grain or a color grade maps to this look when Reelwright borrows a style.',
      'The README GIF is rendered from a pass without the grain, so it stays under 5 MB.',
      'Lofi and minimal music beds sit well under it.',
    ],
  },
  'looks/terminal': {
    when: 'CLIs, libraries and dev tools, where the video has no app to film and the proof is a real command.',
    notes: [
      'It swaps the brand’s fonts for JetBrains Mono, so a monospace reference maps here.',
      'The dev tool template (statement, terminal, code, stat or chart, end) is written for it.',
      'Glitch cuts suit it; use one, on a cut into a scene that already has words on screen.',
    ],
  },
  'looks/poster': {
    when: 'Hype cuts and short ads where the words are the picture: big, tight capitals on slabs of color.',
    notes: [
      'A reference set in big, tight capitals maps to this look.',
      'The scene number cropped in a corner gives a fast run of kinetic beats a sense of count.',
      'Hard cuts by default; try the tape-stop ending on the music.',
    ],
  },
  'looks/blueprint': {
    when: 'Libraries, infrastructure and APIs, where a diagram of what goes in and what comes out explains the tool.',
    notes: [
      'A reference with grid lines maps to this look.',
      'The dimension line draws on at each scene, so slower phrases suit it better than quick ones.',
      'It fades between scenes unless a scene sets its own enter.',
    ],
  },
  'looks/paper': {
    when: 'Playful brands, games and indie projects that want the video to look hand-made.',
    notes: [
      'Scenes move at 12 frames a second with a little shake, like stop motion, while the voice and music run as normal.',
      'A hand-made reference maps to paper or sketch.',
      'Paper grain doesn’t compress, so its MP4s run two to three times the size of clean ones.',
    ],
  },
  'looks/sketch': {
    when: 'Indie projects and explainers that should feel drawn, with a marker under the words that matter.',
    notes: [
      'Star a word in on-screen text and a marker is scribbled under it, on top of the accent color.',
      'The boil (every line wobbling a little) runs all the way through, so its MP4s are bigger than clean ones.',
      'It fades between scenes by default.',
    ],
  },
  'looks/isometric': {
    when: 'SaaS dashboards and web apps, where the screenshots are the story and depth makes them easier to read.',
    notes: [
      'A reference with tilted 3D cards maps to this look.',
      'Devices, windows and list cards drift a little in 3D while each scene holds.',
      'It zooms between scenes, which follows a screen scene into a zoom-pan naturally.',
    ],
  },

  // Transitions
  'transitions/cut': {
    when: 'Fast videos with short shots, where any movement between scenes would slow the pace down.',
    notes: [
      'A reference that changes shots on hard cuts maps to cut, or glitch for one hit.',
      'Short cuts (the 6 s bumper and 15 s ad) always open on a hard cut.',
      'With beat sync on, each cut still lands on a beat.',
    ],
  },
  'transitions/slide': {
    when: 'Most videos: a quiet move that says “next” without pulling attention from the scene that’s arriving.',
    notes: [
      'It is the default with no look set, and with the clean look.',
      'For a harder version that pushes the old scene off, use push.',
    ],
  },
  'transitions/fade': {
    when: 'Slower, calmer videos, and between two scenes that belong together, such as two steps of one idea.',
    notes: [
      'The default for the blueprint and sketch looks.',
      'It suits the calm music bed and longer phrases better than a fast hype cut.',
    ],
  },
  'transitions/zoom': {
    when: 'Going deeper into the same thing: from the app to one part of it, or from a device into a close-up.',
    notes: [
      'The default for the isometric look.',
      'Before a zoom-pan scene it reads as the camera moving in to look closer.',
    ],
  },
  'transitions/splice': {
    when: 'Into the title, or between big moments in a film-look video.',
    notes: [
      'The bar is the brand’s accent color, so the cut itself carries the brand.',
      'The hype template enters its title with a splice.',
      'The default for the film look.',
    ],
  },
  'transitions/push': {
    when: 'Moving along a sequence, such as steps or features, in one direction.',
    notes: [
      'Direction is left by default, or right, up or down.',
      'Up suits a vertical cut, where the feed itself scrolls that way.',
    ],
  },
  'transitions/mask': {
    when: 'One reveal per video, usually into the title, where the brand mark opening up is the moment.',
    notes: [
      'Shape mark uses the brand’s own mark; frame takes an aspect of 9:16, 4:5, 1:1 or 16:9; iris is a circle.',
      'The frame shape introduces a reframe scene well, since both are about aspect ratios.',
    ],
  },
  'transitions/whip': {
    when: 'Between two scenes that don’t follow on from each other, where a plain cut would feel like a jump.',
    notes: [
      'A whoosh comes with it from the sound effects; turn sfx off and the pan is silent.',
      'It takes the same four directions as push.',
    ],
  },
  'transitions/match': {
    when: 'A run of scenes that each center on one shape: the title’s mark, then a device, then a close-up of its screen.',
    notes: [
      'A main shape is a device, window, frame, viewport, or the mark on title and end scenes.',
      'Into a scene with no main shape it becomes a plain dip through the colors.',
    ],
  },
  'transitions/glitch': {
    when: 'Once per video, into a kinetic or statement scene, for a jolt at the hook or the turn.',
    notes: [
      'It lasts four frames, so it reads as a hit rather than a move.',
      'It pairs with the terminal look; more than one per video wears it out.',
    ],
  },

  // Scenes
  'scenes/statement': {
    when: 'The opening second and a half: the problem or a bold claim, before anyone knows whose video it is.',
    notes: [
      'The app launch, feature demo, tool explainer and dev tool templates all open on one, usually on dark.',
      'The feature demo template gives it the kicker “New”.',
    ],
  },
  'scenes/title': {
    when: 'Second, after the hook: the moment the video says whose it is.',
    notes: [
      'Name and tagline come from the brand by default; with a wide logo in the brand, it shows in place of the mark and name.',
      'In short cuts with no keep marks, the 15 s ad adds the title to the first scene and the end card.',
    ],
  },
  'scenes/screen': {
    when: 'Showing the app doing the job: a phone clip, a tablet screen or a desktop screenshot.',
    notes: [
      'capture.mjs --device phone --clip fits the phone frame, --device tablet (820 × 1180 at 2x) fits tablet, and a desktop screenshot fits browser.',
      'Clips play muted, under the voice and music.',
      'Apple’s previews want mostly real footage, so App Store cuts lean on this scene.',
    ],
  },
  'scenes/zoom-pan': {
    when: 'One rich screen with several things worth pointing at: a dashboard, an editor, a results page.',
    notes: [
      'Focus and cursor targets can be names recorded by capture.mjs (“Export button”) instead of fractions.',
      'In the vertical cut a wide screenshot is cropped, so give every phrase a focus.',
      'A slow reference maps to zoom-pan and fewer scenes.',
    ],
  },
  'scenes/features': {
    when: 'Three reasons to try it, after the viewer has seen it work.',
    notes: [
      'Each item gets a tick sound from the effects as it comes in.',
      'Keep items to a short line; the voice can say more than the screen shows.',
    ],
  },
  'scenes/steps': {
    when: 'Explaining a tool by what you give it, what it does and what you get back.',
    notes: [
      'The title is optional; without one, the first phrase brings in the first step.',
      'The diagram scene says the same thing as boxes and arrows, if the flow is the point.',
    ],
  },
  'scenes/stat': {
    when: 'One proof the viewer can check: stars, downloads, a benchmark, a speed.',
    notes: [
      'The value can carry its unit or a plus: “1.3 s”, “12,000+”, even “0”.',
      'If there’s no real number to show, leave the scene out; the dev tool template offers a chart or features in its place.',
    ],
  },
  'scenes/kinetic': {
    when: 'The hook of a hype cut, or a run of one-word beats near the end.',
    notes: [
      'Each word can take its own color: dark, paper, brand or accent.',
      'The hype template opens on two kinetic words, the second on the accent.',
      'With accelerate, the voice also speeds up a little on each beat.',
    ],
  },
  'scenes/reframe': {
    when: 'Showing that one video works in every shape, or that the product does.',
    notes: [
      'Each shape takes its own clip or image and a label.',
      'Set assemble to false to skip the outlines meeting at the end.',
      'The hype template can use it in place of a stat.',
    ],
  },
  'scenes/terminal': {
    when: 'A command-line tool, where the real output is the proof.',
    notes: [
      'Up to 14 lines of output are shown.',
      'The prompt is $ and the title “Terminal” unless you set them.',
      'A transcript from scripts/term.mjs is a real run; props in the story override it.',
    ],
  },
  'scenes/code': {
    when: 'The few lines that make it work, or the diff that adds the feature.',
    notes: [
      'Give file and lines to read a real file from the run instead of pasting code.',
      'Highlights use the file’s own line numbers, one range per phrase after the first.',
      'The window’s title is the file name by default.',
    ],
  },
  'scenes/before-after': {
    when: 'A visual change the viewer can see at a glance: a redesign, a cleanup, a traced image.',
    notes: [
      'Both pictures must show the same view at the same size, or the slider gives the trick away.',
      'Labels are Before and After unless you name them.',
      'Split stops the slider halfway, so both sides stay on screen.',
    ],
  },
  'scenes/quote': {
    when: 'Someone really said something good about it, and you can link to where.',
    notes: [
      'Detail says where: “on GitHub”, “issue #12”.',
      'An avatar is optional; without one, the name carries it.',
    ],
  },
  'scenes/compare': {
    when: 'The old way against the new, in two to four rows you can back up.',
    notes: [
      'Headers are “Before” and “With” plus the product’s name unless you set them.',
      'Each row is an [old, new] pair, revealed one per phrase.',
      'Like stat and chart, every row has to be a fact you can point to.',
    ],
  },
  'scenes/logo-wall': {
    when: 'Real users or integrations you can name, four to twelve of them.',
    notes: [
      'Without an image, the name shows in place of the logo.',
      'Pair it with a quote, so one of the names has words to go with it.',
    ],
  },
  'scenes/diagram': {
    when: 'A tool with no screen, where the flow from input to output is what to explain.',
    notes: [
      'A node can be a label alone, or a label with a sub line under it.',
      'The focus node is in the accent, the middle one by default.',
    ],
  },
  'scenes/chart': {
    when: 'Several real numbers that tell a story together: a benchmark, releases, growth.',
    notes: [
      'A value can be text with one number in it, such as “1.3 s”; values must be zero or more.',
      'The largest value is highlighted unless you pick another.',
      'Reelwright’s own reel charts its scene types per release, from its changelog.',
    ],
  },
  'scenes/end': {
    when: 'Last, always: what to do next and where to go.',
    notes: [
      'The URL defaults to the brand’s.',
      'A stinger adds 1.7 s, and the music ends before it; the 6 s bumper drops it.',
      'Set captions to false on it when its words are already on screen.',
    ],
  },

  // Sound and voice
  'sound/bright': {
    when: 'Launches and demos that should feel upbeat and friendly. Most videos start here.',
    notes: [
      'It is the default mood in the example story.',
      'Set music.seed for another arrangement of the same mood, or music.key and bpm to move it.',
    ],
  },
  'sound/calm': {
    when: 'Explainers, tutorials and gentler brands, where the voice needs room and the cuts can breathe.',
    notes: [
      'At 88 bpm its beats are further apart than bright’s or tech’s, so each cut has more room around it.',
      'It suits the paper look and fades between scenes.',
    ],
  },
  'sound/tech': {
    when: 'Developer tools and SaaS products that should feel driven and precise.',
    notes: [
      'Its minor key sets it apart from bright at nearly the same tempo.',
      'It sits under the isometric look’s drifting screens.',
    ],
  },
  'sound/lofi': {
    when: 'Relaxed dev-tool videos and side projects: a terminal session, a slow walkthrough.',
    notes: [
      'It is the slowest bed with a drum kit, and the only one with a swing.',
      'The crackle matches the film look’s grain.',
    ],
  },
  'sound/cinematic': {
    when: 'A trailer feel: a build toward the reveal, with no drums to fight the voice.',
    notes: [
      'At 72 bpm it is the slowest mood, and the only one with no drum kit.',
      'It ends well on a tape stop before a stinger.',
    ],
  },
  'sound/minimal': {
    when: 'When the voice and the screen should carry it and the music should barely be there.',
    notes: [
      'A spare arrangement leaves the most room for the words.',
      'It suits terminal and code scenes, where the viewer is reading.',
    ],
  },
  'sound/tapestop': {
    when: 'Hype cuts and anything with a stinger, where the ending should land rather than fade.',
    notes: [
      'It works with any mood: set music.end to tapestop.',
      'The hype template suggests it.',
    ],
  },
  'sound/beat-sync': {
    when: 'Always, unless the voice timing matters more than the music’s.',
    notes: [
      'Set beatSync to false to keep the voice-only timing.',
      'A cut never moves so early that it clips a scene’s last word.',
    ],
  },
  'sound/effects': {
    when: 'Most videos. Turn them off when the video will be played under someone else’s audio.',
    notes: [
      'The whoosh follows moving cuts, so a video of hard cuts has fewer.',
      'They are CC0, so there is nothing to credit.',
    ],
  },
  'sound/languages': {
    when: 'A product with users who speak one of the nine, or one cut per language from one story.',
    notes: [
      'A voice id’s first letter sets its language, so jm_kumo alone means Japanese.',
      'The first Japanese or Mandarin build installs a reader for the voice, which takes about a minute, once.',
      'Captions and subtitles break Japanese and Chinese between characters, since they have no spaces.',
    ],
  },
  'sound/own-voice': {
    when: 'When it should be your voice, or a voice actor’s, rather than a generated one.',
    notes: [
      'wav, mp3, m4a, flac and ogg all work.',
      'Silence at each file’s start and end is trimmed, and the timing follows the file’s length.',
      'A missing file stops the build and names it.',
    ],
  },
  'sound/own-music': {
    when: 'You have a track you own or licensed and want it in place of the generated bed.',
    notes: [
      'The first beat must be at 0 s for the cuts to land on it.',
      'Without a bpm the cuts keep the voice-only timing.',
    ],
  },

  // Formats
  'formats/vertical': {
    when: 'Reels, Shorts, TikTok and Stories: the cut most people will see.',
    notes: [
      'In zoom-pan scenes a wide screenshot is cropped here, so give every phrase a focus.',
      'Push up suits it, since the feed scrolls that way.',
    ],
  },
  'formats/square': {
    when: 'Feeds on X and LinkedIn, and anywhere one shape has to work on both phones and desktops.',
    notes: [
      'Rendered first, together with vertical.',
      'Portrait fills more of a phone feed if the platform takes it.',
    ],
  },
  'formats/portrait': {
    when: 'Instagram and LinkedIn feeds, where it takes more of the screen than square.',
    notes: [
      'Captions are on by default, as in the other social cuts.',
      'It is one of the four shapes a reframe scene can snap to.',
    ],
  },
  'formats/landscape': {
    when: 'Your own site, YouTube, a README, and a Google Play listing.',
    notes: [
      'It is the only cut that writes YouTube chapter marks, and only with three chapters of 10 seconds or more.',
      'Captions are off by default here; the subtitle files still come with it.',
    ],
  },
  'formats/appstore': {
    when: 'An iPhone or iPad app’s App Store listing.',
    notes: [
      'The iPhone cut is 886 × 1920 and the iPad cut 1200 × 1600.',
      'The render is checked against Apple’s spec after it’s made.',
      'Mark scenes worth keeping so a long story still fits in 30 seconds.',
    ],
  },
  'formats/6s': {
    when: 'A pre-roll bumper, or the shortest thing worth posting.',
    notes: [
      'Phrases keep their full length, so mark short scenes; the build warns when the cut runs well over.',
      'It renders as name-6s-format.mp4 beside the full video.',
    ],
  },
  'formats/15s': {
    when: 'A short ad, or the App Store’s 15 to 30 seconds.',
    notes: [
      'keep: 6 scenes are in it too, so the 6 s bumper is always a part of it.',
      'Like the bumper, it opens on a hard cut.',
    ],
  },
  'formats/loop': {
    when: 'The top of a README or a landing page, where a video plays muted and forever.',
    notes: [
      'Pass --seconds for its length; five is a good start.',
      'It comes as MP4, WebM and a GIF, so it works in GitHub READMEs too.',
    ],
  },
  'formats/overlay': {
    when: 'Editing a longer video elsewhere and you want Reelwright’s title or end card on top of your footage.',
    notes: [
      'ProRes 4444 for video editors, VP9 with alpha for the web.',
      'Pick the scene with --scene; scene 2 is often the title, after the hook.',
    ],
  },
  'formats/gif': {
    when: 'READMEs, docs and anywhere a video tag won’t play.',
    notes: [
      'It is 540 pixels wide.',
      'Every render makes one, alongside a poster frame, with no flag to set.',
    ],
  },
  'formats/captions': {
    when: 'Any cut that will play muted in a feed, which is most social cuts.',
    notes: [
      'Word timings are estimated from each phrase’s pauses and syllables.',
      'Set a scene’s captions to false to leave it uncaptioned, such as an end card whose words are on screen.',
    ],
  },
  'formats/subtitles': {
    when: 'Every upload: subtitles let players show the words and let search read them.',
    notes: [
      'Lines are as written: pronounce respellings and *stars* don’t show.',
      'Name a chapter with a scene’s chapter field; otherwise it’s the scene’s first line.',
    ],
  },
}
