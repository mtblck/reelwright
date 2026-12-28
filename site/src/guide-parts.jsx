/** Small pieces the guide's pages share. */
import { ITEMS, KINDS } from './catalog.js'
import { itemPath, kindPath } from './routes.js'

export const C = ({ children }) => <code translate="no">{children}</code>

/** A row of catalog links for one kind, under a guide page. */
export function InCatalog({ kind, ids }) {
  const k = KINDS.find((x) => x.key === kind)
  const items = ids ? ids.map((id) => ITEMS.find((i) => i.id === id)) : ITEMS.filter((i) => i.kind === kind)
  return (
    <aside className="rw-in-cat" aria-label={`${k.label} in the catalog`}>
      <p>
        <a href={kindPath(kind)}>{k.label} in the catalog</a>
      </p>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={itemPath(i.id)}>{i.name}</a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

/** A two-column table, scrollable on a phone. */
export function Table({ label, head, rows }) {
  return (
    <div className="rw-table" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, ...rest]) => (
            <tr key={typeof a === 'string' ? a : rest.join()}>
              <th scope="row">{a}</th>
              {rest.map((c, n) => (
                <td key={n}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
