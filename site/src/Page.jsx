import { Shell } from './Shell.jsx'
import { Overview } from './Overview.jsx'
import { CatalogIndex } from './Catalog.jsx'
import { ItemPage } from './ItemPage.jsx'
import { GuidePage } from './Guide.jsx'
import { routeByKey } from './routes.js'

/**
 * One page of the Reelwright site, by its key in routes.js. Every page is its own
 * HTML file (see scripts/pages.js) and they all load main.jsx,
 * which reads the key from <body data-page>.
 */
export function Page({ route = 'home' }) {
  const r = routeByKey(route) ?? routeByKey('home')
  return (
    <Shell section={r.section}>
      {(theme) =>
        r.section === 'guide' ? (
          <GuidePage doc={r.doc} />
        ) : r.item ? (
          <ItemPage id={r.item} />
        ) : r.section === 'catalog' ? (
          <CatalogIndex kind={r.kind} />
        ) : (
          <Overview theme={theme} />
        )
      }
    </Shell>
  )
}
