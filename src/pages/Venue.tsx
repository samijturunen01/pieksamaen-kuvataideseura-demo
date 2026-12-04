import { Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { PageHero } from '../components/PageHero'
import { ProgrammeList } from '../components/ProgrammeTabs'
import { ColorBar, CtaLink, Fact, SectionHead } from '../components/ui'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { CONTACT, mapsDirectionsUrl, PRICES, PROGRAMME_CHECKED, REFERENCES, VENUES, VETURITORI_CONTACT, type ProgrammeId, type VenueId } from '../data/content'

interface VenueConfig {
  programme: ProgrammeId
  venue: VenueId
  title: string
  lead: ReactNode
  hero: { image: ImageName; alt: string; caption: string }
  facts: { label: string; value: ReactNode }[]
  details: { title: string; body: ReactNode }
  photos: { image: ImageName; alt: string; caption?: string }[]
  booking: ReactNode
  topicVenue: 'veturitori' | 'abeli' | 'kirjasto'
}

const CONFIG: Record<'veturitori' | 'abeli' | 'kirjasto', VenueConfig> = {
  veturitori: {
    programme: 'veturitori',
    venue: 'veturitori',
    title: 'Galleria Veturitori',
    lead: (
      <p>
        Galleria Veturitori avattiin tammikuussa 2024 Pieksämäen Veturitallien parvelle. Se on vuokrattavissa kuvataiteen ammattilaisille ja
        harrastajille kahden kuukauden näyttelyjaksoissa – keskellä kaupunkia, 150 metrin päässä rautatieasemalta ja torilta.
      </p>
    ),
    hero: {
      image: 'veturitori-nayttely',
      alt: 'Maalauksia ripustettuna punatiiliselle seinälle Galleria Veturitorin kaarevalla parvella.',
      caption: 'Näyttely Galleria Veturitorin tiiliseinällä',
    },
    facts: [
      { label: 'Vuokra / 2 kk', value: `${PRICES.veturitoriMember} € seuran taiteilijajäsenille, ${PRICES.veturitoriOther} € muille` },
      { label: 'Aukiolo', value: VENUES.veturitori.hours },
      { label: 'Osoite', value: 'Pieksämäen Veturitallit ja Veturitori, Tallikankaankatu 3, 76100 Pieksämäki' },
      { label: 'Tiloista', value: 'Veturitalleja ja Veturitoria vuokraa kulttuurikeskus Poleeni.' },
    ],
    details: {
      title: 'Tila ja ripustus',
      body: (
        <>
          <ul className="apex-list space-y-3">
            <li>
              <strong className="font-display">Portaista vasemmalle:</strong> kuusi noin 4,2 metrin osiota, joissa ripustukseen harjaterästangot noin 1,8
              metrin korkeudella. Osioiden välissä noin 0,75 metrin välipalkit, osassa ripustuspidikkeitä.
            </li>
            <li>
              <strong className="font-display">Portaista oikealle:</strong> seitsemän noin 4,2 metrin osiota ja yhtäjaksoinen ripustustanko noin 1,8 metrin
              korkeudella.
            </li>
            <li>
              <strong className="font-display">Nurkkauksessa</strong> suurin ehjä seinä, jossa ripustustangot noin 3,0 ja 1,8 metrin korkeudella.
            </li>
          </ul>
          <p className="mt-6 border-l-4 border-ember bg-wash px-5 py-4 font-display font-medium">Teokset ripustetaan vain ja ainoastaan ripustustangoista.</p>
          <p className="mt-6 text-graphite">
            Galleria Veturitorin näyttelyt kuuluvat Pieksämäen Kuvataideseuran koordinoimiin näyttelyihin. Vuodesta 2025 vuosinäyttelyn
            stipendiaatti on saanut marras–joulukuun näyttelyvuoron täältä.
          </p>
        </>
      ),
    },
    photos: [
      { image: 'veturitori-halli', alt: 'Veturitallien korkea halli, parvi ja portaat ylhäältä kuvattuna.', caption: 'Veturitallien halli' },
      { image: 'veturitori-portaat', alt: 'Portaat Galleria Veturitorin parvelle ja kyltti Galleria Veturitori.', caption: 'Portaat galleriaan' },
      { image: 'veturitori-ilta', alt: 'Valaistu näyttely näkyy illalla Veturitallien ikkunasta, edessä polkupyörä.', caption: 'Ilta Veturitalleilla' },
    ],
    booking: (
      <>
        <p className="text-dim">Galleria Veturitorin varaukset hoitaa {VETURITORI_CONTACT.name}.</p>
        <ul className="mt-5 space-y-2 font-display">
          <li>
            <PhoneLink phone={VETURITORI_CONTACT.phone} location="veturitori" className="link inline-flex min-h-11 items-center gap-2 text-lg">
              <Phone aria-hidden="true" className="size-4" /> {VETURITORI_CONTACT.phone}
            </PhoneLink>
          </li>
          <li>
            <EmailLink email={VETURITORI_CONTACT.email} location="veturitori" className="link inline-flex min-h-11 items-center gap-2 break-all">
              <Mail aria-hidden="true" className="size-4 shrink-0" /> {VETURITORI_CONTACT.email}
            </EmailLink>
          </li>
        </ul>
      </>
    ),
    topicVenue: 'veturitori',
  },
  abeli: {
    programme: 'abeli',
    venue: 'abeli',
    title: 'Galleria Abeli',
    lead: (
      <p>
        Seura koordinoi yhdessä yhteisöllisen asumisen talo Abelin kanssa taidenäyttelyitä talon alakerran käytävän seinällä. Seinällä on
        valmiina ripustuskoukut noin 20–30 teokselle – edullinen ja helppo paikka omalle näyttelylle.
      </p>
    ),
    hero: {
      image: 'abeli',
      alt: 'Talvisia maisemamaalauksia ripustettuna Galleria Abelin pitkän käytävän seinälle.',
      caption: 'Galleria Abeli, Sirpa Ukkosen taidetta kesällä 2025',
    },
    facts: [
      { label: 'Vuokra / 2 kk', value: `${PRICES.abeli} €, maksetaan näyttelyn alkaessa` },
      { label: 'Maksutiedot', value: `${CONTACT.iban}, viite ${REFERENCES.abeli}` },
      { label: 'Aukiolo', value: VENUES.abeli.hours },
      { label: 'Osoite', value: 'Yhteisöllisen asumisen talo Abeli, Häyrisentie 23–25, 76100 Pieksämäki' },
    ],
    details: {
      title: 'Ennen ripustusta',
      body: (
        <ul className="apex-list space-y-3">
          <li>Varaa näyttelyvuoro seuran sähköpostista. Näyttelyvuoro on kaksi kuukautta.</li>
          <li>Ole yhteydessä Abeliin ennen kuin aloitat ripustuksen.</li>
          <li>Seinällä on valmiit ripustuskoukut noin 20–30 teokselle.</li>
          <li>Maksa 40 euron vuokra näyttelyn alkaessa seuran tilille viitteellä {REFERENCES.abeli}.</li>
        </ul>
      ),
    },
    photos: [],
    booking: (
      <>
        <p className="text-dim">Galleria Abelin näyttelyvuorot varataan seuran sähköpostista.</p>
        <p className="mt-5 font-display">
          <EmailLink email={CONTACT.email} location="abeli" className="link inline-flex min-h-11 items-center gap-2 break-all">
            <Mail aria-hidden="true" className="size-4 shrink-0" /> {CONTACT.email}
          </EmailLink>
        </p>
      </>
    ),
    topicVenue: 'abeli',
  },
  kirjasto: {
    programme: 'kirjasto',
    venue: 'kirjasto',
    title: 'Kuukauden taiteilija',
    lead: (
      <p>
        Pieksämäen pääkirjastossa on joka toinen kuukausi esillä seuran jäsenen teoksia. Kuukauden taiteilija -vuorot ovat seuran
        taiteilijajäsenille ja kannattajajäsenille maksuttomia – yksi hyvä syy liittyä jäseneksi.
      </p>
    ),
    hero: {
      image: 'kirjasto',
      alt: 'Maalauksia pääkirjaston näyttelyseinällä ja hyllyllä kirjojen vieressä, valoisa aula ja suuret ikkunat.',
      caption: 'Kuukauden taiteilija pääkirjastossa: Sisko Ojalan taidetta syys–lokakuussa 2025. Kuva: Riitta Huttunen',
    },
    facts: [
      { label: 'Hinta', value: 'Maksuton seuran taiteilija- ja kannattajajäsenille' },
      { label: 'Kesto', value: 'Kaksi kuukautta' },
      { label: 'Paikka', value: 'Pääkirjasto, Savontie 13, 76100 Pieksämäki' },
      { label: 'Aukiolo', value: VENUES.kirjasto.hours },
    ],
    details: {
      title: 'Näin varaat vuoron',
      body: (
        <>
          <ul className="apex-list space-y-3">
            <li>Varmista, että jäsenmaksusi on maksettu – vuorot ovat jäsenille.</li>
            <li>Varaa vapaa vuoro seuran sähköpostista.</li>
            <li>Tutustu kirjaston ohjeeseen näyttelyn pitäjälle ennen ripustusta.</li>
          </ul>
          <p className="mt-6">
            <ExternalLink href="https://drive.google.com/file/d/1juxrXHGhpj9-FikYn35VR0a-AhPhLXvc/view?usp=sharing" className="link font-display font-medium">
              Kirjaston ohje näyttelyä varten (Google Drive)
            </ExternalLink>
          </p>
        </>
      ),
    },
    photos: [{ image: 'kirjasto-2', alt: 'Kuukauden taiteilijan maalauksia pääkirjaston seinällä ja esittelyhyllyllä.' }],
    booking: (
      <>
        <p className="text-dim">Kuukauden taiteilija -vuorot varataan seuran sähköpostista.</p>
        <p className="mt-5 font-display">
          <EmailLink email={CONTACT.email} location="kirjasto" className="link inline-flex min-h-11 items-center gap-2 break-all">
            <Mail aria-hidden="true" className="size-4 shrink-0" /> {CONTACT.email}
          </EmailLink>
        </p>
      </>
    ),
    topicVenue: 'kirjasto',
  },
}

function VenuePage({ id }: { id: keyof typeof CONFIG }) {
  const c = CONFIG[id]
  const v = VENUES[c.venue]
  return (
    <>
      <PageHero
        eyebrow="Näyttelytila taiteilijoille"
        title={c.title}
        lead={c.lead}
        image={c.hero.image}
        alt={c.hero.alt}
        caption={c.hero.caption}
        crumbs={[{ label: 'Taiteilijoille', to: '/taiteilijoille' }, { label: c.title }]}
      >
        <CtaLink to={`/yhteystiedot?aihe=nayttelytila&tila=${c.topicVenue}#lomake`} location={`venue_${id}`}>
          Kysy vapaata vuoroa
        </CtaLink>
      </PageHero>

      <section aria-labelledby="facts-title" className="py-16 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 id="facts-title" className="display-md">
              Tiedot lyhyesti
            </h2>
            <dl className="mt-8 grid gap-5">
              {c.facts.map((f) => (
                <Fact key={f.label} label={f.label}>
                  {f.value}
                </Fact>
              ))}
            </dl>
            <p className="mt-6">
              <ExternalLink href={mapsDirectionsUrl(v.maps)} className="link inline-flex min-h-11 items-center gap-2 font-display font-medium">
                <MapPin aria-hidden="true" className="size-4" /> Katso reittiohjeet
              </ExternalLink>
            </p>
          </div>
          <div>
            <h2 className="display-md">{c.details.title}</h2>
            <div className="mt-8 text-lg">{c.details.body}</div>
          </div>
        </div>
      </section>

      {c.photos.length > 0 && (
        <section aria-label={`Kuvia: ${c.title}`} className="pb-16">
          <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.photos.map((p) => (
              <figure key={p.image}>
                <div className="relative aspect-[4/5] overflow-hidden bg-wash">
                  <ResponsiveImage
                    name={p.image}
                    fill
                    alt={p.alt}
                    sizes="(min-width: 1312px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, calc(100vw - 2 * var(--page-pad))"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
                {p.caption && <figcaption className="mt-2 font-display text-xs text-graphite">{p.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <ColorBar />

      <section aria-labelledby="programme-title" className="py-20 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Ohjelma" title={`${c.title} 2026–2027`} id="programme-title">
            Seuran julkaiseman ohjelman mukaan ({PROGRAMME_CHECKED}). Vapaa vuoro tarkoittaa, ettei julkaistussa ohjelmassa ole varausta.
          </SectionHead>
          <div className="mt-12">
            <ProgrammeList id={c.programme} />
          </div>
        </div>
      </section>

      <section aria-labelledby="book-title" className="pb-24">
        <div className="wrap">
          <div className="on-night grid gap-10 bg-night p-8 text-paper md:grid-cols-[1.2fr_1fr] md:p-12">
            <div>
              <h2 id="book-title" className="display-md">
                Varaa näyttelyvuoro
              </h2>
              <div className="mt-4">{c.booking}</div>
            </div>
            <div className="flex flex-col justify-center gap-4">
              <CtaLink to={`/yhteystiedot?aihe=nayttelytila&tila=${c.topicVenue}#lomake`} location={`venue_${id}_bottom`}>
                Lähetä kysely lomakkeella
              </CtaLink>
              {id === 'abeli' ? (
                <CtaLink to="/taiteilijoille" variant="secondary" location={`venue_${id}_bottom`}>
                  Vertaa näyttelytiloja
                </CtaLink>
              ) : (
                <CtaLink to="/jasenyys" variant="secondary" location={`venue_${id}_bottom`}>
                  {id === 'kirjasto' ? 'Liity jäseneksi' : 'Jäsenenä edullisemmin'}
                </CtaLink>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export const Veturitori = () => <VenuePage id="veturitori" />
export const Abeli = () => <VenuePage id="abeli" />
export const Library = () => <VenuePage id="kirjasto" />
