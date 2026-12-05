/**
 * Documents the new site hosts itself (public/files). They used to live on the association's old
 * website; the new site never links there (Master Prompt, "No links to the company's existing website").
 * Sources: docs/CONTENT_SOURCES.md.
 */

export interface SiteDocument {
  /** Path under public/ – pass to asset(). */
  file: string
  title: string
  /** File type and size shown next to the link. */
  meta: string
  linkLabel: string
  text: string
}

/** Mervi Riikonen's 40-year history (2007), republished as the association's digital history. */
export const HISTORY_40_PDF: SiteDocument = {
  file: 'files/pieksamaen-kuvataideseura-40-vuotta.pdf',
  title: 'Pieksämäen Kuvataideseura 40 vuotta – 1967–2007',
  meta: 'PDF, 9,6 Mt',
  linkLabel: 'Avaa historiikki',
  text:
    'Mervi Riikosen (FM, taidepedagogi) kirjoittama ja kokoama historiikki kertoo, kuinka Pieksämäelle syntyi aktiivinen kuvataideyhteisö ja miten toiminta vuosien varrella kehittyi. Mukana on seuran perustamiseen, koulutus- ja kurssitoimintaan, näyttelyihin, retkiin, julkiseen taiteeseen sekä taiteilijoiden ja jäsenten toimintaan liittyviä vaiheita.',
}

/** Note from the association's history page about the press material in the 40-year history. */
export const HISTORY_40_PERMISSION =
  'Savon Sanomat, Länsi-Savo ja Pieksämäen Lehti ovat antaneet toukokuussa 2026 luvan julkaista vuonna 2007 julkaistussa historiikissa olevat artikkelit ja kuvat uudelleen verkkohistoriikissa Pieksämäen Kuvataideseuran kotisivuilla.'

/** The association's rules, laid out by scripts/rules-pdf.mjs from the published text. */
export const RULES_PDF: SiteDocument = {
  file: 'files/pieksamaen-kuvataideseura-saannot.pdf',
  title: 'Seuran säännöt',
  meta: 'PDF, 130 kt',
  linkLabel: 'Avaa säännöt',
  text: 'Pieksämäen Kuvataideseura ry:n säännöt, voimassa 1.1.2018 alkaen: seuran tarkoitus, jäsenyys, kokoukset, hallitus ja päätöksenteko.',
}
