import { ArrowRight, FileText } from 'lucide-react'
import { Link } from 'react-router'
import { HistoryCard } from '../components/HistoryCard'
import { PageHero } from '../components/PageHero'
import { ColorBar, CtaLink, SectionHead } from '../components/ui'
import { type ImageName } from '../core/media/ResponsiveImage'
import { asset } from '../core/runtime'
import { HISTORY_ARTICLES, historyPath } from '../data/history/articles'
import { HISTORY_40_PDF, HISTORY_40_PERMISSION, RULES_PDF, type SiteDocument } from '../data/history/documents'

const memories = HISTORY_ARTICLES.filter((a) => a.kind === 'muisto')
const essay = HISTORY_ARTICLES.find((a) => a.kind === 'essee')

export default function History() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Seura', to: '/seura' }, { label: 'Historia' }]}
        eyebrow="Verkkohistoriikki"
        title="Historia – 60 vuotta yhdessä"
        lead={
          <>
            <p>
              Juhlavuoden teema YHDESSÄ näkyy verkkohistoriikin toteutuksessa. Yhteinen tarina rakentuu muistoista, kokemuksista, kuvista ja
              muusta vuosien varrelta kertyneestä aineistosta.
            </p>
            <p className="mt-4 text-base">
              Kaikilla seuran toimintaan osallistuneilla on ollut mahdollisuus tuoda historiikkiin oma näkökulmansa ja kertoa omasta
              toiminnastaan seurassa. Näin siitä on vähitellen rakentunut moniääninen kokonaisuus, jonka olemme tehneet yhdessä.
            </p>
          </>
        }
        image={'historia-30-vuotisjuhlavuosi-1996-8' as ImageName}
        alt="Juhlavieraita näyttelysalissa seuran 25-vuotisjuhlissa 1991."
        caption="Seuran 25-vuotisjuhlat vuonna 1991"
      />

      <section aria-labelledby="documents-title" className="py-20 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Historiikit ja asiakirjat" title="Seuran vaiheet kansien välissä" id="documents-title">
            Seuran ensimmäiset neljä vuosikymmentä on koottu 40-vuotishistoriikkiin. Mervi Riikosen essee jatkaa vuosinäyttelyiden tarinaa, ja
            säännöt kertovat, miten seura toimii.
          </SectionHead>
          <ul className="mt-12 grid gap-px bg-line md:grid-cols-3">
            <DocumentCard doc={HISTORY_40_PDF} note={HISTORY_40_PERMISSION} />
            {essay && (
              <li className="flex flex-col bg-paper p-7 md:p-8" data-reveal>
                <p className="eyebrow">Essee</p>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug">{essay.title}</h3>
                <p className="mt-3 flex-1 text-graphite">{essay.excerpt}</p>
                <Link to={historyPath(essay.slug)} className="link mt-6 inline-flex min-h-11 items-center gap-2 self-start font-display font-medium">
                  Lue essee <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </li>
            )}
            <DocumentCard doc={RULES_PDF} />
          </ul>
        </div>
      </section>

      <ColorBar />

      <section aria-labelledby="memories-title" className="bg-wash py-20 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow="Jäsenten muistot" title="Kuusikymmentä vuotta, monta ääntä" id="memories-title">
            Jäsenet, opettajat ja taiteen ystävät kertovat seuran vuosista: asematunnelin maalauksesta, Iso-Pappilan työhuoneesta, Topin
            Galleriasta, triennaaleista ja kursseista.
          </SectionHead>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {memories.map((a) => (
              <li key={a.slug} data-reveal>
                <HistoryCard article={a} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="hist-cta-title" className="py-20 md:py-24">
        <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 id="hist-cta-title" className="display-md">
              Onko sinulla muisto seuran vuosilta?
            </h2>
            <p className="lead mt-4 text-graphite">Kerro se meille – historia jatkuu, ja seuraavat luvut kirjoitetaan yhdessä.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CtaLink to="/yhteystiedot?aihe=muu" location="history_bottom">
              Kerro muistosi
            </CtaLink>
            <CtaLink to="/jasenyys" variant="secondary" location="history_bottom">
              Liity jäseneksi
            </CtaLink>
          </div>
        </div>
      </section>
    </>
  )
}

function DocumentCard({ doc, note }: { doc: SiteDocument; note?: string }) {
  return (
    <li className="flex flex-col bg-paper p-7 md:p-8" data-reveal>
      <p className="eyebrow">{doc.meta}</p>
      <h3 className="mt-3 font-display text-xl font-semibold leading-snug">{doc.title}</h3>
      <p className="mt-3 flex-1 text-graphite">{doc.text}</p>
      {note && <p className="mt-3 text-sm text-graphite">{note}</p>}
      <a href={asset(doc.file)} className="link mt-6 inline-flex min-h-11 items-center gap-2 self-start font-display font-medium">
        <FileText aria-hidden="true" className="size-4" /> {doc.linkLabel}
        <span className="sr-only"> ({doc.meta})</span>
      </a>
    </li>
  )
}
