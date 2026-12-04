import { Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import { useState } from 'react'
import { InquiryForm } from '../components/InquiryForm'
import { PageHero } from '../components/PageHero'
import { ColorBar, SectionHead } from '../components/ui'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { CONTACT, mapsDirectionsUrl, mapsEmbedUrl, mapsSearchUrl, VENUES, VETURITORI_CONTACT, type VenueId } from '../data/content'

const MAP_VENUES: VenueId[] = ['veturitori', 'abeli', 'kirjasto', 'iso-pappila', 'tyohuone']

function VenueMap() {
  const [active, setActive] = useState<VenueId>('veturitori')
  const v = VENUES[active]
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
      <div>
        <p id="map-venues-label" className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-graphite">
          Valitse paikka
        </p>
        <ul aria-labelledby="map-venues-label" className="mt-4 border-t-2 border-ink">
          {MAP_VENUES.map((id) => {
            const x = VENUES[id]
            const on = id === active
            return (
              <li key={id} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(id)}
                  className={`flex w-full items-start gap-3 py-4 text-left transition-colors ${on ? 'text-ink' : 'text-graphite hover:text-ink'}`}
                >
                  <span aria-hidden="true" className={`mt-1.5 h-3.5 w-2 shrink-0 ${on ? 'bg-ember' : 'bg-line'}`} />
                  <span>
                    <span className="block font-display text-lg font-semibold">{x.name}</span>
                    <span className="text-sm">
                      {x.street}, {x.postalCode} {x.city}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <div>
        <ClickToLoadEmbed
          title={`Kartta: ${v.name}, ${v.street}, ${v.city}`}
          src={mapsEmbedUrl(v.maps)}
          buttonLabel="Näytä kartta"
          className="relative flex aspect-[4/3] flex-col items-center justify-center gap-5 overflow-hidden bg-wash p-8 text-center data-[embed=loaded]:block data-[embed=loaded]:p-0 md:aspect-[16/10]"
          frameClassName="absolute inset-0 h-full w-full border-0"
          buttonClassName="btn btn-primary"
          event="map_load"
        >
          <MapPin aria-hidden="true" className="size-10 text-ember" />
          <p className="max-w-sm text-graphite">
            Kartta ladataan Google Mapsista vasta, kun avaat sen. Silloin Google voi käsitellä laitteesi tietoja.
          </p>
        </ClickToLoadEmbed>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-display font-medium">
          <ExternalLink href={mapsSearchUrl(v.maps)} className="link inline-flex min-h-11 items-center">
            Avaa Google Mapsissa: {v.name}
          </ExternalLink>
          <ExternalLink href={mapsDirectionsUrl(v.maps)} className="link inline-flex min-h-11 items-center">
            Katso reittiohjeet
          </ExternalLink>
        </div>
        <p className="mt-2 text-sm text-graphite">{v.hours}</p>
      </div>
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Yhteystiedot"
        title="Kysy, liity tai varaa – ota yhteyttä"
        lead={
          <p>
            Seuran asioita hoidetaan vapaaehtoisvoimin. Tavoitat meidät sähköpostilla tai puhelimitse tiistaisin ja keskiviikkoisin klo 9–12 –
            muina aikoina voit lähettää tekstiviestin.
          </p>
        }
      >
        <ul className="grid gap-4 sm:grid-cols-3">
          <li>
            <PhoneLink phone={CONTACT.phone} location="contact_hero" className="panel flex h-full flex-col gap-1 p-5 hover:shadow-[0_0_0_2px_var(--color-ink)]">
              <Phone aria-hidden="true" className="size-5 text-ember" />
              <span className="mt-2 font-display text-lg font-semibold">{CONTACT.phone}</span>
              <span className="text-sm text-graphite">{CONTACT.phoneHours}</span>
            </PhoneLink>
          </li>
          <li>
            <a href={`sms:${CONTACT.phone.replace(/\s/g, '')}`} className="panel flex h-full flex-col gap-1 p-5 hover:shadow-[0_0_0_2px_var(--color-ink)]">
              <MessageSquare aria-hidden="true" className="size-5 text-ember" />
              <span className="mt-2 font-display text-lg font-semibold">Tekstiviesti</span>
              <span className="text-sm text-graphite">Muina aikoina</span>
            </a>
          </li>
          <li>
            <EmailLink email={CONTACT.email} location="contact_hero" className="panel flex h-full flex-col gap-1 p-5 hover:shadow-[0_0_0_2px_var(--color-ink)]">
              <Mail aria-hidden="true" className="size-5 text-ember" />
              <span className="mt-2 break-all font-display font-semibold">{CONTACT.email}</span>
              <span className="text-sm text-graphite">Jäsenyys, varaukset, kurssit</span>
            </EmailLink>
          </li>
        </ul>
      </PageHero>

      <section id="lomake" aria-labelledby="form-title" className="scroll-mt-24 py-20 md:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHead eyebrow="Yhteydenottolomake" title="Lähetä viesti seuralle" id="form-title">
              Valitse aihe ja kerro asiasi – kaikki kentät eivät ole pakollisia.
            </SectionHead>
            <div className="mt-10 space-y-8">
              <div className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-lg font-semibold">Galleria Veturitorin varaukset</h3>
                <p className="mt-1 text-graphite">{VETURITORI_CONTACT.name}</p>
                <p className="mt-2 flex flex-col gap-1 font-display">
                  <PhoneLink phone={VETURITORI_CONTACT.phone} location="contact_veturitori" className="link">
                    {VETURITORI_CONTACT.phone}
                  </PhoneLink>
                  <EmailLink email={VETURITORI_CONTACT.email} location="contact_veturitori" className="link break-all">
                    {VETURITORI_CONTACT.email}
                  </EmailLink>
                </p>
              </div>
              <div className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-lg font-semibold">Postiosoite</h3>
                <p className="mt-1 text-graphite">
                  {CONTACT.postal.name}
                  <br />
                  {CONTACT.postal.street}
                  <br />
                  {CONTACT.postal.postalCode} {CONTACT.postal.city}
                </p>
              </div>
              <div className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-lg font-semibold">Maksut ja laskutus</h3>
                <p className="mt-1 text-graphite">
                  Y-tunnus {CONTACT.businessId}
                  <br />
                  Tili {CONTACT.iban}
                  <br />
                  Saaja: Pieksämäen Kuvataideseura ry
                </p>
              </div>
              <div className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-lg font-semibold">Somessa</h3>
                <p className="mt-2 flex gap-5 font-display">
                  <ExternalLink href={CONTACT.facebook} className="link">
                    Facebook
                  </ExternalLink>
                  <ExternalLink href={CONTACT.instagram} className="link">
                    Instagram
                  </ExternalLink>
                </p>
              </div>
            </div>
          </div>
          <div className="panel p-6 md:p-10">
            <InquiryForm />
          </div>
        </div>
      </section>

      <ColorBar />

      <section aria-labelledby="map-title" className="py-20 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Näyttelypaikat kartalla" title="Löydä perille" id="map-title">
            Seuralla ei ole omaa toimistoa, mutta näyttelyt, kurssit ja tapahtumat ovat näissä paikoissa.
          </SectionHead>
          <div className="mt-12">
            <VenueMap />
          </div>
        </div>
      </section>
    </>
  )
}
