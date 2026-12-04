import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { useToday } from '../components/NowShowing'
import { PageHero } from '../components/PageHero'
import { ColorBar, CtaLink, SectionHead } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { SectionLink } from '../core/routing/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { openSlots, PRICES, PROGRAMME_CHECKED, REFERENCES, slotLabel, CONTACT } from '../data/content'

const OPTIONS = [
  {
    name: 'Galleria Veturitori',
    to: '/taiteilijoille/galleria-veturitori',
    who: 'Ammattilaiset ja harrastajat',
    length: '2 kuukautta',
    price: `${PRICES.veturitoriMember} € taiteilijajäsenille, ${PRICES.veturitoriOther} € muille`,
    book: 'Tarja Vatanen',
  },
  {
    name: 'Galleria Abeli',
    to: '/taiteilijoille/galleria-abeli',
    who: 'Avoin haku',
    length: '2 kuukautta',
    price: `${PRICES.abeli} €`,
    book: 'Seuran sähköposti',
  },
  {
    name: 'Kuukauden taiteilija',
    to: '/taiteilijoille/kuukauden-taiteilija',
    who: 'Taiteilija- ja kannattajajäsenet',
    length: '2 kuukautta',
    price: 'Maksuton',
    book: 'Seuran sähköposti',
  },
  {
    name: 'Vuosinäyttely',
    to: '/taiteilijoille#vuosinayttely',
    who: 'Kaikki taiteen tekijät, jurytys',
    length: 'Marraskuusta tammikuuhun',
    price: `${PRICES.annualFeeMember} € jäsenille, ${PRICES.annualFeeOther} € muille`,
    book: 'Ilmoittautuminen syksyllä',
  },
  {
    name: 'Kesänäyttely',
    to: '/nayttelyt',
    who: 'Jäsenet ja kannattajajäsenet',
    length: 'Kesä',
    price: 'Maksuton',
    book: 'Ilmoittautumislomake keväällä',
  },
] as const

const GRANT_LINKS = [
  { label: 'Suomen Kulttuurirahasto', href: 'https://skr.fi/' },
  { label: 'Taiteen edistämiskeskus', href: 'https://www.taike.fi/' },
  { label: 'Suomen Kuvataidejärjestöjen Liitto', href: 'https://www.skjl.fi/' },
  { label: 'Suomen Taiteilijaseura', href: 'https://www.artists.fi/fi' },
  { label: 'Julkisen taiteen kalenteri', href: 'https://www.julkinentaide.fi/fi/kalenteri' },
] as const

function OpenSlots() {
  const day = useToday()
  const groups = [
    { id: 'abeli' as const, name: 'Galleria Abeli', to: '/taiteilijoille/galleria-abeli' },
    { id: 'kirjasto' as const, name: 'Kuukauden taiteilija', to: '/taiteilijoille/kuukauden-taiteilija' },
    { id: 'veturitori' as const, name: 'Galleria Veturitori', to: '/taiteilijoille/galleria-veturitori' },
  ]
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {groups.map((g) => {
        const slots = openSlots(g.id, day)
        return (
          <li key={g.id} className="panel p-6">
            <h3 className="font-display text-xl font-semibold">{g.name}</h3>
            {slots.length ? (
              <ul className="apex-list mt-4 space-y-2">
                {slots.map((s) => (
                  <li key={`${s.year}-${s.from}`} className="capitalize">
                    {slotLabel(s)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-graphite">Julkaistussa ohjelmassa ei ole vapaita vuoroja – kysy peruutuspaikkoja ja vuotta 2028.</p>
            )}
            <Link to={g.to} className="link mt-5 inline-flex min-h-11 items-center font-display text-sm font-medium">
              Hinnat ja varaaminen
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default function Artists() {
  return (
    <>
      <PageHero
        eyebrow="Taiteilijoille"
        title="Näyttely- ja työtilaa taiteen tekijöille"
        lead={
          <p>
            Seura tarjoaa paikallisille ja muualta tuleville tekijöille näyttelyvuoroja kolmessa tilassa, kaksi vuosittaista näyttelyä ja
            työpisteitä omalta työhuoneelta. Taiteilijajäsenenä saat useimmista edullisemman hinnan.
          </p>
        }
        image="veturitori-seinat"
        alt="Galleria Veturitorin tyhjä parvi: punatiiliseinät, ripustustangot ja ikkunat Veturitallien halliin."
        caption="Galleria Veturitorin parvi Veturitalleilla"
      >
        <CtaLink to="/yhteystiedot?aihe=nayttelytila#lomake" location="artists_hero">
          Kysy näyttelyvuoroa
        </CtaLink>
      </PageHero>

      <section aria-labelledby="compare-title" className="py-20 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Vertaa vaihtoehtoja" title="Missä voit pitää näyttelyn" id="compare-title">
            Hinnat ja ehdot seuran julkaiseman tiedon mukaan ({PROGRAMME_CHECKED}).
          </SectionHead>
          <div className="mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label="Näyttelymahdollisuuksien vertailu">
            <table className="data-table min-w-[44rem]">
              <thead>
                <tr>
                  <th scope="col">Paikka</th>
                  <th scope="col">Kenelle</th>
                  <th scope="col">Kesto</th>
                  <th scope="col">Hinta</th>
                  <th scope="col">Varaus</th>
                </tr>
              </thead>
              <tbody>
                {OPTIONS.map((o) => (
                  <tr key={o.name}>
                    <th scope="row" className="font-display font-semibold">
                      {o.to.includes('#') ? (
                        <SectionLink to={o.to} className="link">
                          {o.name}
                        </SectionLink>
                      ) : (
                        <Link to={o.to} className="link">
                          {o.name}
                        </Link>
                      )}
                    </th>
                    <td>{o.who}</td>
                    <td>{o.length}</td>
                    <td className="font-display font-medium">{o.price}</td>
                    <td>{o.book}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="open-title" className="bg-wash py-20 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Vapaat vuorot" title="Vielä vapaana julkaistussa ohjelmassa" id="open-title">
            Ohjelma on julkaistu jo vuodelle 2027. Varmista tilanne aina sähköpostilla – lista perustuu seuran julkaisemaan ohjelmaan.
          </SectionHead>
          <div className="mt-10">
            <OpenSlots />
          </div>
        </div>
      </section>

      <section id="vuosinayttely" aria-labelledby="annual-title" className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHead eyebrow="Vuosinäyttely" title="Tarjoa teoksiasi vuosinäyttelyyn" id="annual-title">
              Vuosinäyttely on kaikille taiteen tekijöille avoin, ja teokset valitaan jurytyksellä. Vuodesta 2025 kuraattori on valinnut
              näyttelyn taiteilijoista stipendiaatin, joka saa yksityisnäyttelyn Galleria Veturitorissa seuraavana loppuvuonna.
            </SectionHead>
            <div className="relative mt-10 aspect-[16/10] overflow-hidden">
              <ResponsiveImage
                name="poleeni-2"
                fill
                alt="Värikkäitä maalauksia ja vitriinejä Poleenin näyttelysalissa."
                sizes="(min-width: 1312px) 600px, (min-width: 1024px) 46vw, calc(100vw - 2 * var(--page-pad))"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:pt-24">
            <h3 className="font-display text-2xl font-semibold">Näin osallistut</h3>
            <ol className="mt-6 space-y-6">
              {[
                ['Valitse 1–3 teosta', 'Teosten pitää olla valmistuneita viimeisten kolmen vuoden aikana.'],
                [
                  'Viimeistele ripustus',
                  'Poleenissa ripustuslangat tulevat ylhäältä suoraan, seiniin ei kiinnitetä koukkuja. Myös valmiskehyksissä tarvitaan ruuvit yläreunaan. Veistoksille on jalustoja ja mediateoksille pari näyttöä.',
                ],
                [
                  'Ilmoittaudu ja maksa',
                  `Täytä ilmoittautumislomake (samalla näyttelysopimus) verkossa tai paperilla. Maksu ${PRICES.annualFeeMember} € jäsenille ja ${PRICES.annualFeeOther} € muille tilille ${CONTACT.iban}, viite ${REFERENCES.annualExhibition}, tai kortilla paikan päällä.`,
                ],
                ['Tuo teokset Poleeniin', 'Merkitse jokaisen teoksen taakse yhteystietosi. Jurytyksen tuloksen voi tiedustella sähköpostilla ripustuspäivänä.'],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span aria-hidden="true" className="font-body text-4xl font-bold leading-none text-ember">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold">{t}</p>
                    <p className="mt-1 text-graphite">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t border-line pt-5 text-graphite">
              Vuoden 2027 vuosinäyttelyn aikataulu ja ilmoittautumisohjeet julkaistaan myöhemmin. Jokainen vastaa itse teostensa
              vakuuttamisesta; näyttelytilassa on kameravalvonta.
            </p>
          </div>
        </div>
      </section>

      <ColorBar />

      <section aria-labelledby="studio-title" className="on-night bg-night text-paper">
        <div className="wrap grid gap-10 py-20 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Työhuone · Kuusitie 41</p>
            <h2 id="studio-title" className="display-lg mt-4">
              Työpiste {PRICES.studioMonth} eurolla kuukaudessa
            </h2>
            <p className="lead mt-5 text-dim">
              Seuran työhuoneessa on vesipiste, pöytiä, hyllyjä ja kaappeja sekä grafiikan prässi. Tilaan pääsee myös paikallisliikenteen
              bussilla.
            </p>
            <div className="mt-8">
              <CtaLink to="/taiteilijoille/tyohuone" location="artists_studio">
                Tutustu työhuoneeseen
              </CtaLink>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <ResponsiveImage
              name="kuvataidekoulu-grafiikka"
              fill
              alt="Kädet levittävät telalla sinistä painoväriä grafiikan laatalle kurssilla."
              sizes="(min-width: 1312px) 560px, (min-width: 1024px) 44vw, calc(100vw - 2 * var(--page-pad))"
              imgClassName="h-full w-full object-cover object-[50%_60%]"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="grants-title" className="py-20 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <SectionHead eyebrow="Hyödyllistä" title="Apurahat, residenssit ja kilpailut" id="grants-title">
            Pieksämäen Kuvataideseura on Suomen Kuvataidejärjestöjen Liiton jäsenjärjestö. Näistä löydät haettavat apurahat ja ajankohtaiset
            taidekilpailut.
          </SectionHead>
          <ul className="border-t-2 border-ink">
            {GRANT_LINKS.map((g) => (
              <li key={g.href} className="border-b border-line">
                <ExternalLink href={g.href} className="group flex min-h-14 items-center justify-between gap-4 py-3 font-display text-lg font-medium hover:text-rust">
                  {g.label}
                  <ArrowRight aria-hidden="true" className="size-5 -rotate-45 transition-transform group-hover:rotate-0" />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
