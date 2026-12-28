import { kindOf } from './catalog.js'
import { demoFor } from './item-demo.jsx'

/** A card's picture: its demo, or a plate with its name in the kind's color. */
export function Thumb({ item }) {
  return (
    demoFor(item, { card: true }) ?? (
      <div className="rw-plate" data-kind={item.kind} aria-hidden="true">
        <span className="rw-plate-kind">{kindOf(item.kind).one}</span>
        <span className="rw-plate-name">{item.name}</span>
      </div>
    )
  )
}
