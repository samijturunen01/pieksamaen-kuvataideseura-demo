/**
 * PROJECT WIRING: the layout and page component of each route in src/routes.ts.
 * Pages are eager (small site, every route prerendered); the contact page holds the form.
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import Artists from '../pages/Artists'
import Contact from '../pages/Contact'
import Courses from '../pages/Courses'
import Exhibitions from '../pages/Exhibitions'
import History from '../pages/History'
import { historyArticlePages } from '../pages/HistoryArticle'
import Home from '../pages/Home'
import Membership from '../pages/Membership'
import NotFound from '../pages/NotFound'
import Privacy from '../pages/Privacy'
import Society from '../pages/Society'
import Studio from '../pages/Studio'
import { Abeli, Library, Veturitori } from '../pages/Venue'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
/** Route id → page component (every page route needs one). */
export const pages: Record<string, ComponentType> = {
  home: Home,
  exhibitions: Exhibitions,
  artists: Artists,
  veturitori: Veturitori,
  abeli: Abeli,
  library: Library,
  studio: Studio,
  courses: Courses,
  membership: Membership,
  society: Society,
  history: History,
  ...historyArticlePages,
  contact: Contact,
  privacy: Privacy,
}
