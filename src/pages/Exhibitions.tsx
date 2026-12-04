import { Clock, MapPin } from 'lucide-react'
import { NowShowing } from '../components/NowShowing'
import { PageHero } from '../components/PageHero'
import { ProgrammeTabs } from '../components/ProgrammeTabs'
import { ColorBar, CtaLink, Fact, SectionHead } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { mapsDirectionsUrl, VENUES, type VenueId } from '../data/content'

const VENUE_LIST: { id: VenueId; text: string }[] = [
  { id: 'poleeni', text: 'Seuran vuosinäyttely joka loppuvuosi – ja kesällä 2027 myös kesänäyttely Kellariteatteri Moreenissa.' },
  { id: 'veturitori', text: 'Kahden kuukauden yksityis- ja ryhmänäyttelyt Veturitallien parvella, 150 metrin päässä rautatieasemalta ja torilta.' },
  { id: 'abeli', text: 'Näyttelyseinä yhteisöllisen asumisen talon alakerran käytävällä – taidetta asukkaiden ja vierailijoiden arkeen.' },
  { id: 'kirjasto', text: 'Kuukauden taiteilija: seuran jäsenten teoksia pääkirjastossa kahden kuukauden jaksoissa.' },
  { id: 'iso-pappila', text: 'Kesänäyttely ja kesätapahtumat historiallisessa pappilassa – viimeksi kesällä 2026.' },
]

export default function Exhibitions() {
  return (
    <>
      <PageHero
        eyebrow="Näyttelyt"
        title="Taidetta esillä ympäri vuoden"
        lead={
          <p>
            Pieksämäen Kuvataideseura järjestää vuosittain kaksi omaa näyttelyä – jurytetyn vuosinäyttelyn ja jäsenten kesänäyttelyn – ja
            koordinoi näyttelyitä Galleria Veturitoriin, Galleria Abeliin ja pääkirjaston Kuukauden taiteilija -seinälle.
          </p>
        }
        image="poleeni"
        alt="Maalauksia ja veistoksia kulttuurikeskus Poleenin valoisassa näyttelysalissa."
        caption="Kulttuurikeskus Poleenin näyttelysali, Pieksämäen nuorten taiteilijoiden triennaali 2023"
      />

      <section aria-labelledby="now-title" className="py-20 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Nyt esillä" title="Mitä voit nähdä nyt" id="now-title">
            Lista päivittyy näyttelyohjelman mukaan. Tilat ovat avoinna omien aukioloaikojensa mukaan – ne löytyvät sivun lopusta.
          </SectionHead>
          <div className="mt-12">
            <NowShowing />
          </div>
        </div>
      </section>

      <ColorBar />

      <section aria-labelledby="annual-title" className="on-night bg-night text-paper">
        <div className="wrap grid gap-12 py-20 md:py-24 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow">60. vuosinäyttely · kulttuurikeskus Poleeni</p>
            <h2 id="annual-title" className="display-lg mt-4">
              Yhdessä – Pieksämäen kuvataideseura 60&nbsp;vuotta
            </h2>
            <p className="lead mt-6 text-dim">
              Seura juhlistaa kuutta vuosikymmentään 60. vuosinäyttelyllä. Teokset valitsi kuraattorina eläkkeellä oleva kulttuuritoimittaja
              ja kuvataidekriitikko Hannele Tikkinen, joka seurasi alueen kuvataide-elämää pitkään Savon Sanomien kulttuuritoimittajana.
            </p>
            <dl className="mt-10 grid gap-5 sm:grid-cols-2">
              <Fact label="Avoinna">20.11.2026–9.1.2027 kulttuurikeskuksen aukioloaikoina</Fact>
              <Fact label="Paikka">Kulttuurikeskus Poleeni, Savontie 13, Pieksämäki</Fact>
              <Fact label="Stipendiaatti">Tarja Vatanen – yksityisnäyttely Galleria Veturitorissa marras–joulukuussa 2027</Fact>
              <Fact label="Juuri ennen">59. vuosinäyttely Inspiraatio 2025, kuraattorina Jonna Suurhasko</Fact>
            </dl>
          </div>
          <figure className="relative">
            <div className="relative aspect-[4/3] overflow-hidden">
              <ResponsiveImage
                name="poleeni-veistokset"
                fill
                alt="Veistoksia jalustoilla ja maalauksia Poleenin kaksikerroksisessa näyttelysalissa."
                sizes="(min-width: 1312px) 620px, (min-width: 1024px) 48vw, calc(100vw - 2 * var(--page-pad))"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 font-display text-xs text-dim">Poleenin näyttelysali, nuorten taiteilijoiden triennaali 2023</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="programme-title" className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow="Näyttelyohjelma" title="Gallerioiden ohjelma 2026–2027" id="programme-title">
            Näyttelyjaksot ovat pääosin kahden kuukauden mittaisia. Valitse paikka nähdäksesi sen ohjelman.
          </SectionHead>
          <div className="mt-12">
            <ProgrammeTabs />
          </div>
        </div>
      </section>

      <section aria-labelledby="summer-title" className="bg-wash py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden">
              <ResponsiveImage
                name="iso-pappila-konsertti"
                fill
                alt="Yleisöä kesänäyttelyn harmonikkakonsertissa Iso-Pappilassa; edessä kaksi keraamista veistosta jalustoilla."
                sizes="(min-width: 1312px) 600px, (min-width: 1024px) 46vw, calc(100vw - 2 * var(--page-pad))"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <p className="col-span-2 font-display text-xs text-graphite">Harmonikkakonsertti kesänäyttelyssä 2026. Kuva: Saila Korhonen</p>
          </div>
          <div>
            <SectionHead eyebrow="Kesänäyttely" title="Jäsenten kesänäyttely – ilman jurytystä" id="summer-title">
              Kesänäyttelyyn voivat tuoda 1–3 viimeisten kolmen vuoden aikana valmistunutta teosta kaikki seuran jäsenet ja kannattajajäsenet.
              Osallistuminen on maksutonta.
            </SectionHead>
            <ul className="mt-8 space-y-4">
              <li className="border-l-4 border-apricot pl-5">
                <p className="font-display text-lg font-semibold">Kesä 2026 – Iso-Pappila</p>
                <p className="text-graphite">1.–23.7.2026. Mukana oli 34 taiteilijaa ja 64 teosta, ja valvonta hoidettiin yhteisöllisesti.</p>
              </li>
              <li className="border-l-4 border-ember pl-5">
                <p className="font-display text-lg font-semibold">Kesä 2027 – kulttuurikeskus Poleeni</p>
                <p className="text-graphite">Kellariteatteri Moreenissa 21.5.–14.8.2027. Ilmoittautumisohjeet julkaistaan lähempänä.</p>
              </li>
            </ul>
            <div className="mt-8">
              <CtaLink to="/jasenyys" location="exhibitions_summer">
                Liity jäseneksi ja osallistu
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="venues-title" className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow="Paikat ja aukioloajat" title="Missä näyttelyt ovat" id="venues-title" />
          <ul className="mt-12 grid gap-x-12 gap-y-2 md:grid-cols-2">
            {VENUE_LIST.map(({ id, text }) => {
              const v = VENUES[id]
              return (
                <li key={id} className="border-t border-line py-7">
                  <h3 className="font-display text-2xl font-semibold">{v.name}</h3>
                  <p className="mt-2 text-graphite">{text}</p>
                  <p className="mt-4 flex gap-2.5">
                    <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-rust" />
                    <span>
                      {v.street}, {v.postalCode} {v.city}
                    </span>
                  </p>
                  <p className="mt-1.5 flex gap-2.5">
                    <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-rust" />
                    <span>{v.hours}</span>
                  </p>
                  <p className="mt-3">
                    <ExternalLink href={mapsDirectionsUrl(v.maps)} className="link inline-flex min-h-11 items-center font-display text-sm font-medium">
                      Katso reittiohjeet: {v.name}
                    </ExternalLink>
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="artist-cta-title" className="pb-24">
        <div className="wrap">
          <div className="grid gap-8 border-2 border-ink p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
            <div>
              <h2 id="artist-cta-title" className="display-md">
                Haluatko oman näyttelyn Pieksämäelle?
              </h2>
              <p className="mt-3 max-w-2xl text-graphite">
                Katso hinnat, tilojen tekniset tiedot ja vapaat vuorot – ja osallistu seuraavaan vuosinäyttelyyn.
              </p>
            </div>
            <CtaLink to="/taiteilijoille" location="exhibitions_artists">
              Tietoa taiteilijoille
            </CtaLink>
          </div>
        </div>
      </section>
    </>
  )
}
