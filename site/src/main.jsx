import { boot, startCounting } from 'site-kit'
import './fonts.css'
import './reset.css'
import './foundation.css'
import 'site-kit/tipjar.css'
import './base.css'
import './page.css'
import './reel.css'
import './demos/index.css'
import './site/index.css'
import { PAGE_COMPONENTS } from './Pages.jsx'
import { BASE } from './routes.js'

// The catalog has a page per kind and per item: count them as two kinds of page, never which item.
startCounting('reelwright', { base: BASE, routes: [BASE, `${BASE}catalog/*`, `${BASE}guide/*`] })

// Every page of the site loads this script; its <body data-page> says which page it is.
const Page = PAGE_COMPONENTS[document.body.dataset.page]
boot(<Page />)
