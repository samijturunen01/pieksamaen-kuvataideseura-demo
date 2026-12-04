import { Bus, Droplets, Printer, Table2 } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaLink, Fact, SectionHead } from '../components/ui'
import { ExternalLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { CONTACT, mapsDirectionsUrl, PRICES, VENUES } from '../data/content'

const FEATURES = [
  { icon: Droplets, title: 'Vesipiste', text: 'Työhuoneella on oma vesipiste.' },
  { icon: Table2, title: 'Pöytiä, hyllyjä ja kaappeja', text: 'Tilaa työskentelyyn ja tarvikkeiden säilytykseen.' },
  { icon: Printer, title: 'Grafiikan prässi', text: 'Käytettävissä taidegrafiikan vedostamiseen.' },
  { icon: Bus, title: 'Paikallisliikenne', text: 'Työhuoneelle pääsee Pieksämäen paikallisliikenteen bussilla.' },
] as const

export default function Studio() {
  const v = VENUES.tyohuone
  return (
    <>
      <PageHero
        eyebrow="Työhuone"
        title="Oma työpiste taiteen tekemiseen"
        lead={
          <p>
            Pieksämäen Kuvataideseura vuokraa taiteilijoille työtilaa seuran työhuoneelta Kuusitie 41:stä. Työpiste maksaa {PRICES.studioMonth} euroa
            kuukaudessa (vuonna 2026), ja työhuoneessa on vapaita työpisteitä.
          </p>
        }
        image="kuvataidekoulu-maalaus"
        alt="Nuori taiteilija maalaa pöydän ääressä seuran tiloissa, taustalla liitutaulu."
        caption="Kansainvälisen kuvataidekoulun viikonloppu keväällä 2026"
        crumbs={[{ label: 'Taiteilijoille', to: '/taiteilijoille' }, { label: 'Työhuone' }]}
      >
        <CtaLink to="/yhteystiedot?aihe=tyohuone#lomake" location="studio_hero">
          Kysy vapaata työpistettä
        </CtaLink>
      </PageHero>

      <section aria-labelledby="features-title" className="py-20 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Mitä työhuoneella on" title="Valmis tila keskittyä tekemiseen" id="features-title" />
          <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-paper p-7">
                <Icon aria-hidden="true" className="size-8 text-ember" strokeWidth={1.75} />
                <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-graphite">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="practical-title" className="bg-wash py-20 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="practical-title" className="display-md">
              Käytännön asiat
            </h2>
            <dl className="mt-8 grid gap-5">
              <Fact label="Hinta">{PRICES.studioMonth} € / kk (2026)</Fact>
              <Fact label="Osoite">Kuusitie 41, 2. kerros (ravintolarakennuksen yläkerta), {v.postalCode} {v.city}</Fact>
              <Fact label="Kysy vapaita työpisteitä">
                <PhoneLink phone={CONTACT.phone} location="studio" className="link font-display">
                  {CONTACT.phone}
                </PhoneLink>{' '}
                ({CONTACT.phoneHours}) tai lomakkeella
              </Fact>
            </dl>
            <p className="mt-6">
              <ExternalLink href={mapsDirectionsUrl(v.maps)} className="link inline-flex min-h-11 items-center font-display font-medium">
                Katso reittiohjeet työhuoneelle
              </ExternalLink>
            </p>
          </div>
          <div>
            <h2 className="display-md">Yhteiset pelisäännöt</h2>
            <ul className="apex-list mt-8 space-y-3 text-lg">
              <li>Työhuoneella ei ole jätehuoltoa: jokainen huolehtii omista jätteistään kierrätysohjeiden mukaan.</li>
              <li>Lähtiessä sammutetaan valot, suljetaan ikkunat ja lukitaan ovet.</li>
              <li>Samassa tilassa järjestetään myös seuran kursseja ja jäseniltoja.</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="studio-cta-title" className="py-20 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden">
            <ResponsiveImage
              name="kuvataidekoulu-grafiikka"
              fill
              alt="Grafiikan laatta ja sininen painoväri telalla kurssilla."
              sizes="(min-width: 1312px) 600px, (min-width: 1024px) 46vw, calc(100vw - 2 * var(--page-pad))"
              imgClassName="h-full w-full object-cover object-[50%_60%]"
            />
          </div>
          <div>
            <SectionHead eyebrow="Tue työhuonetta" title="Yritys, tule mesenaatiksi" id="studio-cta-title">
              Seura etsii paikallisia yrityksiä tukemaan työhuoneen ylläpitoa, nuorten taideopetusta ja näyttelytoimintaa. Kiitokseksi
              julkaisemme yrityksenne logon seuran verkkosivuilla ja kerromme tuesta somessa ja tiedotteissa.
            </SectionHead>
            <div className="mt-8">
              <CtaLink to="/yhteystiedot?aihe=jasenyys&laji=yritys#lomake" variant="secondary" location="studio_sponsor">
                Kysy mesenaattiyhteistyöstä
              </CtaLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
