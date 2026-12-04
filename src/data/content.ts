/**
 * Verified content of Pieksämäen Kuvataideseura ry – one place for facts the pages share.
 * Sources and check dates: docs/CONTENT_SOURCES.md. Nothing here is invented: when a fact was not
 * published by the association, it is left out.
 */

export const CONTACT = {
  email: 'pieksamaenkuvataideseura@gmail.com',
  phone: '040 551 88 22',
  phoneHours: 'ti–ke klo 9–12',
  phoneNote: 'Muina aikoina voit lähettää tekstiviestin.',
  postal: { name: 'Pieksämäen Kuvataideseura ry', street: 'Saarantie 10', postalCode: '76130', city: 'Pieksämäki' },
  businessId: '0932658-4',
  iban: 'FI02 5340 0020 1784 46',
  facebook: 'https://www.facebook.com/pieksamaenkuvataideseura',
  instagram: 'https://www.instagram.com/pieksamaenkuvataideseura/',
  /** The association's current WordPress site – history blog, rules and archive live there. */
  oldSite: 'https://www.pieksamaenkuvataideseura.fi',
} as const

/** Galleria Veturitori bookings are handled by a named contact person. */
export const VETURITORI_CONTACT = { name: 'Tarja Vatanen', phone: '044 034 8811', email: 'tarja.m.vatanen@gmail.com' } as const

/** Payment references published by the association. */
export const REFERENCES = {
  membership: '2215',
  annualExhibition: '2312',
  abeli: '1915',
} as const

export const FACTS = {
  founded: 'joulukuussa 1966',
  registered: '15.2.1967',
  members: 92,
  membersChecked: 'tammikuussa 2026',
  union: 'Suomen Kuvataidejärjestöjen Liitto',
} as const

/* ------------------------------------------------------------------------------------------------
 * Venues
 * --------------------------------------------------------------------------------------------- */

export type VenueId = 'veturitori' | 'abeli' | 'kirjasto' | 'poleeni' | 'iso-pappila' | 'tyohuone'

export interface Venue {
  id: VenueId
  name: string
  /** Where it is, in one line. */
  place: string
  street: string
  postalCode: string
  city: string
  hours: string
  /** Query for Google Maps (embed + directions). */
  maps: string
}

export const VENUES: Record<VenueId, Venue> = {
  veturitori: {
    id: 'veturitori',
    name: 'Galleria Veturitori',
    place: 'Pieksämäen Veturitallien parvella, ydinkeskustassa',
    street: 'Tallikankaankatu 3',
    postalCode: '76100',
    city: 'Pieksämäki',
    hours: 'Veturitallien aukioloaikoina, tavallisesti ma–la 7–18 ja su 12–17. Kesällä ja tapahtumien aikaan ajat voivat poiketa.',
    maps: 'Pieksämäen Veturitallit, Tallikankaankatu 3, 76100 Pieksämäki',
  },
  abeli: {
    id: 'abeli',
    name: 'Galleria Abeli',
    place: 'Yhteisöllisen asumisen talo Abelin alakerran käytävällä',
    street: 'Häyrisentie 23–25',
    postalCode: '76100',
    city: 'Pieksämäki',
    hours: 'Näyttely avoinna ma–pe klo 10–15.',
    maps: 'Häyrisentie 23, 76100 Pieksämäki',
  },
  kirjasto: {
    id: 'kirjasto',
    name: 'Pääkirjasto – Kuukauden taiteilija',
    place: 'Pieksämäen pääkirjasto, kulttuurikeskus Poleeni',
    street: 'Savontie 13',
    postalCode: '76100',
    city: 'Pieksämäki',
    hours: 'Kirjaston aukioloaikoina.',
    maps: 'Pieksämäen pääkirjasto, Savontie 13, 76100 Pieksämäki',
  },
  poleeni: {
    id: 'poleeni',
    name: 'Kulttuurikeskus Poleeni',
    place: 'Vuosinäyttely ja kesänäyttely 2027',
    street: 'Savontie 13',
    postalCode: '76100',
    city: 'Pieksämäki',
    hours: 'Kulttuurikeskuksen aukioloaikoina.',
    maps: 'Kulttuurikeskus Poleeni, Savontie 13, 76100 Pieksämäki',
  },
  'iso-pappila': {
    id: 'iso-pappila',
    name: 'Iso-Pappila',
    place: 'Kesänäyttely, kesäkurssit ja kuvataidepäivä',
    street: 'Sylvinkuja 5',
    postalCode: '76100',
    city: 'Pieksämäki',
    hours: 'Kesänäyttelyn aikaan, esimerkiksi kesällä 2026 ti–la klo 13–17.',
    maps: 'Pieksämäen Iso-Pappila, Sylvinkuja 5, 76100 Pieksämäki',
  },
  tyohuone: {
    id: 'tyohuone',
    name: 'Seuran työhuone',
    place: 'Kurssit ja vuokratyöpisteet, ravintolarakennuksen 2. kerros',
    street: 'Kuusitie 41',
    postalCode: '76120',
    city: 'Pieksämäki',
    hours: 'Työpisteiden vuokralaisille ja kurssien aikaan.',
    maps: 'Kuusitie 41, 76120 Pieksämäki',
  },
}

export const mapsSearchUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
export const mapsDirectionsUrl = (query: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`
export const mapsEmbedUrl = (query: string) => `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`

/* ------------------------------------------------------------------------------------------------
 * Exhibition programmes – two-month slots as published by the association (checked 4.12.2026)
 * --------------------------------------------------------------------------------------------- */

export interface Slot {
  year: number
  /** First and last month (1–12), inclusive. */
  from: number
  to: number
  /** Artist(s) or exhibition; empty = no booking in the published programme. */
  artist: string
  title?: string
  note?: string
}

export type ProgrammeId = 'veturitori' | 'abeli' | 'kirjasto'

export const PROGRAMMES: Record<ProgrammeId, readonly Slot[]> = {
  veturitori: [
    { year: 2025, from: 1, to: 2, artist: 'Paola Kovanen' },
    { year: 2025, from: 3, to: 4, artist: 'Tuula Lehikoinen' },
    { year: 2025, from: 5, to: 6, artist: 'Aikuisten kuvataidekoulu' },
    { year: 2025, from: 7, to: 8, artist: 'Kenttu Keinänen' },
    { year: 2025, from: 9, to: 10, artist: 'Esy – Pieksämäen seudun eläinsuojeluyhdistys' },
    { year: 2025, from: 11, to: 12, artist: 'Seija Hynninen ja Pirkko Halonen' },
    { year: 2026, from: 1, to: 2, artist: 'Elina Mattila', title: 'Salainen yhteys' },
    { year: 2026, from: 3, to: 4, artist: 'Tuija Seppänen ja Varpu Nurmi' },
    { year: 2026, from: 5, to: 6, artist: 'Heli Kolehmainen' },
    { year: 2026, from: 7, to: 8, artist: 'Jenni Mönkkönen', title: 'Kaahee makkee' },
    { year: 2026, from: 9, to: 10, artist: 'Katja Taimi Väänänen' },
    { year: 2026, from: 11, to: 12, artist: 'Sinikka Vesterinen', note: 'Stipendinäyttely – vuoden 2025 vuosinäyttelyn stipendiaatti' },
    { year: 2027, from: 1, to: 2, artist: 'Heli Kolehmainen' },
    { year: 2027, from: 3, to: 4, artist: 'Vilma Leinonen' },
    { year: 2027, from: 5, to: 6, artist: 'Juha Hemminki' },
    { year: 2027, from: 7, to: 8, artist: 'Hannu Karvinen', title: 'Mustavalkoisia' },
    { year: 2027, from: 9, to: 10, artist: 'Riku Tarvonen' },
    { year: 2027, from: 11, to: 12, artist: 'Tarja Vatanen', note: 'Stipendinäyttely – 60. vuosinäyttelyn stipendiaatti' },
  ],
  abeli: [
    { year: 2025, from: 1, to: 4, artist: 'Irma Tiusanen' },
    { year: 2025, from: 5, to: 8, artist: 'Sirpa Ukkonen' },
    { year: 2025, from: 9, to: 10, artist: 'Irma Tiusanen ja Riitta Vauhkonen' },
    { year: 2025, from: 11, to: 12, artist: 'Kenttu Keinänen' },
    { year: 2026, from: 1, to: 4, artist: 'Kirsti Pekkinen', title: 'Veden äärellä', note: 'Akvarelleja' },
    { year: 2026, from: 5, to: 5, artist: 'Abeli Art', note: 'Kansainvälisen kuvataidekoulun oppijoiden teoksia' },
    { year: 2026, from: 6, to: 6, artist: '' },
    { year: 2026, from: 7, to: 7, artist: 'Raija Vauhkonen', note: 'Valokuvia' },
    { year: 2026, from: 8, to: 8, artist: 'Raija Hämäläinen ja Raija Vauhkonen', note: 'Valokuvia ja runoja' },
    { year: 2026, from: 9, to: 10, artist: 'Raili Saloviin' },
    { year: 2026, from: 11, to: 12, artist: 'Kenttu Keinänen' },
    { year: 2027, from: 1, to: 2, artist: '' },
    { year: 2027, from: 3, to: 4, artist: 'Kirsti Pekkinen' },
    { year: 2027, from: 5, to: 6, artist: 'Alena Pasavets' },
    { year: 2027, from: 7, to: 8, artist: '' },
    { year: 2027, from: 9, to: 10, artist: 'Mirja Karjalainen' },
    { year: 2027, from: 11, to: 12, artist: '' },
  ],
  kirjasto: [
    { year: 2026, from: 1, to: 2, artist: 'Henna Makkonen' },
    { year: 2026, from: 3, to: 4, artist: 'Juha Hemminki' },
    { year: 2026, from: 5, to: 6, artist: 'Heli Kolehmainen' },
    { year: 2026, from: 7, to: 8, artist: 'Raili Saloviin' },
    { year: 2026, from: 9, to: 10, artist: 'Kenttu Keinänen' },
    { year: 2026, from: 11, to: 12, artist: 'Kirsti Pekkinen' },
    { year: 2027, from: 1, to: 2, artist: 'Annastiina Gylling' },
    { year: 2027, from: 3, to: 4, artist: 'Mirja Karjalainen' },
    { year: 2027, from: 5, to: 6, artist: 'Riitta Vauhkonen' },
    { year: 2027, from: 7, to: 8, artist: '' },
    { year: 2027, from: 9, to: 10, artist: 'Alena Pasavets' },
    { year: 2027, from: 11, to: 12, artist: 'Kirsti Pekkinen' },
  ],
}

export const PROGRAMME_CHECKED = '4.12.2026'

/** Date-bounded exhibitions (annual, summer and one-off shows). Dates are inclusive, YYYY-MM-DD. */
export interface Exhibition {
  id: string
  title: string
  subtitle?: string
  venue: VenueId
  where?: string
  start: string
  end: string
  dates: string
  kind: 'vuosinayttely' | 'kesanayttely' | 'nayttely'
}

export const EXHIBITIONS: readonly Exhibition[] = [
  {
    id: 'vuosinayttely-2026',
    title: 'Yhdessä – Pieksämäen kuvataideseura 60 vuotta',
    subtitle: '60. vuosinäyttely, kuraattorina Hannele Tikkinen',
    venue: 'poleeni',
    start: '2026-11-20',
    end: '2027-01-09',
    dates: '20.11.2026–9.1.2027',
    kind: 'vuosinayttely',
  },
  {
    id: 'sirpa-ukkonen-2026',
    title: 'Sirpa Ukkosen maalauksia',
    venue: 'kirjasto',
    where: 'Pääkirjaston yläaula',
    start: '2026-12-02',
    end: '2027-01-04',
    dates: '2.12.2026–4.1.2027',
    kind: 'nayttely',
  },
  {
    id: 'kesanayttely-2026',
    title: 'Kesänäyttely 2026',
    subtitle: '34 taiteilijaa, 64 teosta',
    venue: 'iso-pappila',
    start: '2026-07-01',
    end: '2026-07-23',
    dates: '1.–23.7.2026, ti–la klo 13–17',
    kind: 'kesanayttely',
  },
  {
    id: 'kesanayttely-2027',
    title: 'Kesänäyttely 2027',
    subtitle: 'Kellariteatteri Moreenissa',
    venue: 'poleeni',
    start: '2027-05-21',
    end: '2027-08-14',
    dates: '21.5.–14.8.2027',
    kind: 'kesanayttely',
  },
]

export const MONTHS = ['tammikuu', 'helmikuu', 'maaliskuu', 'huhtikuu', 'toukokuu', 'kesäkuu', 'heinäkuu', 'elokuu', 'syyskuu', 'lokakuu', 'marraskuu', 'joulukuu'] as const
const MONTH_SHORT = ['tammi', 'helmi', 'maalis', 'huhti', 'touko', 'kesä', 'heinä', 'elo', 'syys', 'loka', 'marras', 'joulu'] as const

export function slotLabel(s: Slot): string {
  if (s.from === s.to) return `${MONTHS[s.from - 1]} ${s.year}`
  return `${MONTH_SHORT[s.from - 1]}–${MONTHS[s.to - 1]} ${s.year}`
}

/** Month key "YYYY-MM" of a date. */
export const monthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
export const dayKey = (d: Date) => `${monthKey(d)}-${String(d.getDate()).padStart(2, '0')}`

/** Prerendered pages show the programme as of the last content check; the browser updates it. */
export const REFERENCE_DAY = '2026-12-04'

export function slotOn(programme: ProgrammeId, day: string): Slot | null {
  const [y, m] = day.split('-').map(Number)
  return PROGRAMMES[programme].find((s) => s.year === y && m >= s.from && m <= s.to && s.artist) ?? null
}

export function exhibitionsOn(day: string): Exhibition[] {
  return EXHIBITIONS.filter((e) => e.start <= day && day <= e.end)
}

/** Published programme slots with no booking, from the given day onwards. */
export function openSlots(programme: ProgrammeId, day: string): Slot[] {
  const [y, m] = day.split('-').map(Number)
  return PROGRAMMES[programme].filter((s) => !s.artist && (s.year > y || (s.year === y && s.to >= m)))
}

/* ------------------------------------------------------------------------------------------------
 * Membership and prices (as published; checked 4.12.2026)
 * --------------------------------------------------------------------------------------------- */

export const MEMBERSHIP = {
  artist: { price: 35, label: 'Taiteilijajäsen' },
  supporter: { price: 26, label: 'Kannattajajäsen' },
  company: { price: 100, label: 'Yritys kannattajajäsenenä' },
} as const

export const PRICES = {
  veturitoriMember: 100,
  veturitoriOther: 150,
  abeli: 40,
  studioMonth: 35,
  annualFeeMember: 15,
  annualFeeOther: 20,
} as const

/* ------------------------------------------------------------------------------------------------
 * People
 * --------------------------------------------------------------------------------------------- */

export const BOARD = {
  label: 'Hallitus 2026',
  members: [
    { name: 'Riitta Huttunen', title: 'kuvanveistäjä, TaM', role: 'Puheenjohtaja' },
    { name: 'Tarja Kunttunen', title: 'teollinen muotoilija, TaM', role: 'Varapuheenjohtaja' },
    { name: 'Arja Hirvonen', title: 'tekninen avustaja', role: 'Sihteeri ja rahastonhoitaja' },
    { name: 'Hannele Haatainen', title: 'taidemaalari', role: 'Hallituksen jäsen' },
    { name: 'Saku Santeri Heinonen', title: 'kuvataiteilija, AMK', role: 'Hallituksen jäsen' },
    { name: 'Henna Tarkiainen', title: 'graafinen suunnittelija', role: 'Hallituksen jäsen' },
    { name: 'Merja Jauhijärvi', title: 'musiikin suunnittelijaopettaja', role: 'Varajäsen' },
    { name: 'Lotta Salminen', title: 'asiantuntija', role: 'Varajäsen' },
  ],
} as const

/** Artist members who have chosen to publish a public website or profile (members' page). */
export const MEMBER_LINKS: readonly { name: string; title?: string; url: string; label: string }[] = [
  { name: 'Hannele Haatainen', title: 'taidemaalari', url: 'https://sites.google.com/view/hannele-haatainen', label: 'Kotisivu' },
  { name: 'Riitta Huttunen', title: 'kuvanveistäjä, TaM', url: 'https://riittahuttunen.com', label: 'riittahuttunen.com' },
  { name: 'Tarja Kunttunen', url: 'https://www.tarjakunttunen.com/', label: 'tarjakunttunen.com' },
  { name: 'Susanna Tyrväinen', url: 'https://www.designersusanna.fi', label: 'designersusanna.fi' },
  { name: 'Tarja Vatanen', url: 'https://www.instagram.com/tarjavatanen.art/', label: 'Instagram' },
  { name: 'Eija Vatanen-Siitari', url: 'https://www.instagram.com/siilinpiha/', label: 'Instagram' },
  { name: 'Margaretha Zidani', url: 'https://www.instagram.com/marga_leetta_art/', label: 'Instagram' },
]

/** Words of members, quoted verbatim from the association's 60th-anniversary history blog. */
export const MEMBER_VOICES = [
  {
    quote: 'Avajaisissa on aina paikalla taiteilijoita kertomassa teoksistaan. Se antaa katsomiseen uutta näkökulmaa.',
    name: 'Terttu Kivimäki',
    role: 'naarajärveläinen kuva- ja muun taiteen ystävä',
    source: 'https://www.pieksamaenkuvataideseura.fi/jasenmuistot/taide-antaa-uusia-ystavia/',
  },
  {
    quote: 'Uutta puhtia tekemiseen hain ja sainkin seuran järjestämiltä kesäkursseilta, niillä oli laadukas opetus ja innostava ilmapiiri.',
    name: 'Raili Saloviin',
    role: 'taiteilijajäsen',
    source: 'https://www.pieksamaenkuvataideseura.fi/jasenmuistot/kuvataideseuran-jasenyys-paluu-maalaamisen-pariin/',
  },
] as const

/** Supporters thanked on the association's website. */
export const SUPPORTERS = [
  'Suomen Kulttuurirahaston Etelä-Savon rahasto (Rantasalmen rahasto)',
  'Leader-ryhmä Veej’jakaja ry ja Etelä-Savon ELY-keskus',
  'Pieksämäen kaupungin kulttuuri- ja vapaa-aikatoimi sekä nuorisotoimi',
  'Etelä-Savon kulttuurirahasto',
  'K-Citymarket Pieksämäki',
  'Kulkuri Markus',
  'Säästötalo Äijäpark ja Sirkkis – alennus taidetarvikkeista',
] as const
