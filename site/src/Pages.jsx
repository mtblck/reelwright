import { Missing } from './Missing.jsx'
import { Page } from './Page.jsx'
import { ROUTES } from './routes.js'

/** Each page's component, by its key in routes.js (and its body's data-page). '404' is the not-found page. */
export const PAGE_COMPONENTS = {
  ...Object.fromEntries(ROUTES.map(({ key }) => [key, () => <Page route={key} />])),
  404: Missing,
}
