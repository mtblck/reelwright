/** Which catalog items have a moving demo, and which one (MiniDemos.jsx draws them). */

/** Transitions with a looping tile, by their catalog key. */
export const TRANSITION_DEMOS = new Set(['cut', 'slide', 'fade', 'zoom', 'splice', 'push', 'mask', 'whip', 'glitch', 'match', 'beat'])

/** Other items' demos, by item id: the name of a MiniDemo. Items without one show a plate. */
export const ITEM_DEMOS = {
  'formats/captions': 'captions',
  'formats/vertical': 'captions',
  'scenes/zoom-pan': 'camera',
  'scenes/screen': 'camera',
  'scenes/terminal': 'terminal',
  'scenes/before-after': 'proof',
  'scenes/kinetic': 'trailer',
  'scenes/end': 'trailer',
  'sound/tapestop': 'trailer',
  'sound/effects': 'sound',
  'sound/bright': 'sound',
  'sound/calm': 'sound',
  'sound/tech': 'sound',
  'sound/lofi': 'sound',
  'sound/cinematic': 'sound',
  'sound/minimal': 'sound',
  'sound/own-music': 'sound',
  'formats/6s': 'lengths',
  'formats/15s': 'lengths',
}
