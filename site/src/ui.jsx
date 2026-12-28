import { CopyButton } from 'site-kit'

/** Tabs with arrow keys, Home and End, as the ARIA tabs pattern has them. */
export function Tabs({ tabs, active, setActive, id, label, render = (t) => t.label }) {
  const onKeyDown = (event) => {
    const at = tabs.findIndex((t) => t.key === active)
    const i = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[event.key]
    if (i === undefined) return
    event.preventDefault()
    const n = (i + tabs.length) % tabs.length
    setActive(tabs[n].key)
    document.getElementById(`${id}-${tabs[n].key}`)?.focus()
  }
  return (
    <div className="bk-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {tabs.map((t) => (
        <button
          key={t.key}
          id={`${id}-${t.key}`}
          type="button"
          role="tab"
          aria-selected={active === t.key}
          aria-controls={`${id}-panel`}
          tabIndex={active === t.key ? 0 : -1}
          onClick={() => setActive(t.key)}
        >
          {render(t)}
        </button>
      ))}
    </div>
  )
}

/** A block of code to copy. */
export function Code({ code, label }) {
  return (
    <div className="bk-panel">
      <pre tabIndex={0} aria-label="Code">
        <code translate="no">{code}</code>
      </pre>
      <CopyButton className="rw-copy" statusClass="rw-copy-status" text={code} label={label} />
    </div>
  )
}

