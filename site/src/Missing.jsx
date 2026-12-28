import { Shell } from './Shell.jsx'
import { BASE, guidePath, kindPath } from './routes.js'

/** What an address the site doesn't have shows. */
export function Missing() {
  return (
    <Shell>
      <header className="rw-page-head">
        <h1 className="rw-h1 rw-h1-page">This scene got cut</h1>
        <p className="bk-lead">
          Nothing is at this address. The page may have moved, or the link may be mistyped. Try <a href={BASE}>the overview</a>,{' '}
          <a href={kindPath()}>the catalog</a> or <a href={guidePath('install')}>the guide</a>.
        </p>
      </header>
    </Shell>
  )
}
