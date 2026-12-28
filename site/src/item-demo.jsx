import { LookStage, TransitionStage } from './Demos.jsx'
import { MiniDemo } from './MiniDemos.jsx'
import { ITEM_DEMOS, TRANSITION_DEMOS } from './demo-keys.js'

/** Demos too tall for a 16:9 card; their pages still show them. */
const TALL = new Set(['formats/captions', 'formats/vertical'])

/** The moving picture for an item, or null when it has none. */
export function demoFor(item, { card = false } = {}) {
  if (item.kind === 'looks') return <LookStage look={item.key} />
  if (item.kind === 'transitions' && TRANSITION_DEMOS.has(item.key)) return <TransitionStage k={item.key} />
  if (item.id === 'sound/beat-sync') return <TransitionStage k="beat" />
  const name = ITEM_DEMOS[item.id]
  if (!name || (card && TALL.has(item.id))) return null
  return <MiniDemo name={name} />
}
