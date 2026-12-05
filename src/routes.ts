/**
 * PROJECT ROUTE REGISTRY – every URL of the Pieksämäen Kuvataideseura website (pure data).
 * Information architecture: docs/CONVERSION_STRATEGY.md.
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd } from './core/seo/jsonld'
import { MEMBERSHIP_FAQ } from './data/faq'
import { articleRouteId, HISTORY_ARTICLES, historyPath } from './data/history/articles'

const heroPreload = {
  as: 'image' as const,
  type: 'image/webp',
  imagesrcset: ['480', '720', '960', '1280', '1600'].map((w) => `images/hero-${w}.webp ${w}w`).join(', '),
  imagesizes: '(min-width: 1024px) 52vw, calc(100vw - 2.5rem)',
}

const routeList: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'Kuvataidetta, näyttelyitä ja yhteisö Pieksämäellä',
    description:
      'Pieksämäen Kuvataideseura – taiteilijoiden ja taiteenharrastajien yhdistys vuodesta 1966. Näyttelyitä ympäri vuoden, kursseja ja tilaa tekijöille.',
    nav: { label: 'Etusivu', order: 0 },
    preload: [heroPreload],
  },
  {
    id: 'exhibitions',
    path: '/nayttelyt',
    title: 'Näyttelyt – nyt esillä ja tulossa',
    description:
      'Pieksämäen Kuvataideseuran näyttelyt: vuosinäyttely kulttuurikeskus Poleenissa, Galleria Veturitori, Galleria Abeli, Kuukauden taiteilija pääkirjastossa ja kesänäyttely.',
    nav: { label: 'Näyttelyt', order: 10 },
  },
  {
    id: 'artists',
    path: '/taiteilijoille',
    title: 'Taiteilijoille – näyttelytilat ja työhuone',
    description:
      'Näyttelyvuorot Galleria Veturitorissa, Galleria Abelissa ja pääkirjastossa, vuosinäyttelyn jurytys ja työpisteet seuran työhuoneella.',
    nav: { label: 'Taiteilijoille', order: 20 },
    sections: [{ id: 'vuosinayttely', label: 'Vuosinäyttely' }],
  },
  {
    id: 'veturitori',
    path: '/taiteilijoille/galleria-veturitori',
    title: 'Galleria Veturitori – näyttelytila Veturitallien parvella',
    description:
      'Galleria Veturitori Pieksämäen ydinkeskustassa: kahden kuukauden näyttelyjaksot, vuokra 100 € jäsenille ja 150 € muille. Tila, ohjelma ja varaukset.',
    breadcrumbLabel: 'Galleria Veturitori',
  },
  {
    id: 'abeli',
    path: '/taiteilijoille/galleria-abeli',
    title: 'Galleria Abeli – näyttelyseinä Abelin talossa',
    description:
      'Galleria Abeli Häyrisentiellä: valmiit ripustuskoukut 20–30 teokselle, kahden kuukauden näyttelyvuoro 40 eurolla. Vapaat vuorot, ohjelma ja varausohjeet.',
    breadcrumbLabel: 'Galleria Abeli',
  },
  {
    id: 'library',
    path: '/taiteilijoille/kuukauden-taiteilija',
    title: 'Kuukauden taiteilija – näyttely pääkirjastossa',
    description:
      'Kuukauden taiteilija -näyttelyvuorot Pieksämäen pääkirjastossa ovat maksuttomia Pieksämäen Kuvataideseuran taiteilija- ja kannattajajäsenille. Ohjelma ja varaaminen.',
    breadcrumbLabel: 'Kuukauden taiteilija',
  },
  {
    id: 'studio',
    path: '/taiteilijoille/tyohuone',
    title: 'Työhuone – vuokraa työpiste taiteilijalle',
    description:
      'Pieksämäen Kuvataideseuran työhuone Kuusitie 41:ssä: työpiste 35 € kuukaudessa, vesipiste, pöydät, hyllyt ja grafiikan prässi. Kysy vapaita työpisteitä.',
    breadcrumbLabel: 'Työhuone',
  },
  {
    id: 'courses',
    path: '/kurssit',
    title: 'Kurssit, tapahtumat ja taideretket',
    description:
      'Maalaus-, piirustus-, grafiikka- ja ekoprinttikursseja, Helene Schjerfbeckin päivän maalaustapahtuma, jäsenillat ja taideretket Pieksämäellä.',
    nav: { label: 'Kurssit', order: 30 },
  },
  {
    id: 'membership',
    path: '/jasenyys',
    title: 'Jäsenyys – liity taiteilija- tai kannattajajäseneksi',
    description:
      'Liity Pieksämäen Kuvataideseuraan: taiteilijajäsen 35 €, kannattajajäsen 26 € ja yritys 100 € vuodessa. Jäsenedut, hakuohjeet ja maksutiedot.',
    nav: { label: 'Jäsenyys', order: 40 },
    jsonLd: () => [faqJsonLd(MEMBERSHIP_FAQ)],
  },
  {
    id: 'society',
    path: '/seura',
    title: 'Seura – 60 vuotta kuvataidetta Pieksämäellä',
    description:
      'Pieksämäen Kuvataideseura perustettiin joulukuussa 1966. Lue seuran tarina, juhlavuoden Yhdessä-teema, hallitus, jäsenten sivut ja tukijat.',
    nav: { label: 'Seura', order: 50 },
  },
  {
    id: 'history',
    path: '/seura/historia',
    title: 'Historia – 60 vuotta yhdessä',
    description:
      'Pieksämäen Kuvataideseuran verkkohistoriikki: jäsenten muistoja kuudelta vuosikymmeneltä, 40-vuotishistoriikki, Mervi Riikosen essee ja seuran säännöt.',
    breadcrumbLabel: 'Historia',
  },
  ...HISTORY_ARTICLES.map(
    (a): RouteDef => ({
      id: articleRouteId(a.slug),
      path: historyPath(a.slug),
      title: a.author ? `${a.title} – ${a.author}` : a.title,
      description: a.excerpt,
      breadcrumbLabel: a.title,
      jsonLd: ({ url }) => [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.title,
          ...(a.author ? { author: { '@type': 'Person', name: a.author } } : {}),
          publisher: { '@type': 'Organization', name: site.name },
          inLanguage: 'fi',
          url,
        },
      ],
    }),
  ),
  {
    id: 'contact',
    path: '/yhteystiedot',
    title: 'Yhteystiedot ja näyttelypaikat kartalla',
    description:
      'Ota yhteyttä Pieksämäen Kuvataideseuraan: sähköposti, puhelin ti–ke klo 9–12, yhteydenottolomake sekä näyttelypaikkojen osoitteet ja reittiohjeet.',
    nav: { label: 'Yhteystiedot', order: 60 },
    sections: [{ id: 'lomake', label: 'Yhteydenottolomake' }],
  },
  {
    id: 'privacy',
    path: '/tietosuojaseloste',
    title: 'Tietosuojaseloste',
    description: 'Miten Pieksämäen Kuvataideseuran verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, palveluntarjoajat ja oikeutesi.',
  },
  {
    id: 'notFound',
    path: '/404',
    kind: 'notFound',
    title: 'Sivua ei löytynyt',
    description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle tai valitse näyttelyt, kurssit tai jäsenyys.',
  },
]

export const routes = defineRoutes(routeList, site)
