import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react'
import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { ColorBar, CtaLink, SectionHead } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { asset } from '../core/runtime'
import { BOARD, FACTS, MEMBER_LINKS, SUPPORTERS } from '../data/content'
import { HISTORY_40_PDF, RULES_PDF } from '../data/history/documents'

const MILESTONES = [
  { year: '1966', text: 'Pieksämäen Kuvataideseura perustetaan joulukuussa paikkakunnan taiteilijoiden ja taiteenharrastajien yhteiseksi yhdistykseksi.' },
  { year: '1967', text: 'Yhdistys rekisteröidään 15. helmikuuta.' },
  { year: '1990–2006', text: 'Vuosinäyttelyt kulttuurikeskus Poleenissa kokoavat taiteilijat, juryttäjät ja kriitikot yhteiseen näyttämöön.' },
  { year: '1996', text: '30-vuotisjuhlavuosi Poleenissa ja seuran 30-vuotisjulkaisu.' },
  { year: '2007', text: 'Mervi Riikosen kokoama 40-vuotishistoriikki kertoo seuran ensimmäiset neljä vuosikymmentä.' },
  { year: '2023', text: 'Pieksämäeltä lähtöisin olevien nuorten taiteilijoiden 7. triennaali Perintö jää sarjan viimeiseksi.' },
  { year: '2024', text: 'Galleria Veturitori avataan tammikuussa Veturitallien parvelle.' },
  { year: '2025', text: 'Uusi visuaalinen ilme ja uusi perinne: vuosinäyttelyn stipendiaatti saa oman näyttelyn.' },
  { year: '2026', text: '60 vuotta: kansainvälinen kuvataidekoulu nuorille, verkkohistoriikki ja 60. vuosinäyttely Yhdessä.' },
] as const

export default function Society() {
  return (
    <>
      <PageHero
        eyebrow="Seura"
        title="Kuusi vuosikymmentä kuvataidetta Pieksämäellä"
        lead={
          <p>
            Pieksämäen Kuvataideseura on paikkakuntamme ammattitaiteilijoiden ja taiteenharrastajien yhteinen yhdistys. Tavoitteemme on
            edistää kuvataidetta Pieksämäen seudulla – näyttelyin, kurssein, retkin ja tarjoamalla tekijöille tilaa.
          </p>
        }
        image="triennaali"
        alt="Ryhmäkuva taiteilijoista kulttuurikeskus Poleenin näyttelysalissa suurten maalausten edessä."
        caption="Nuorten taiteilijoiden 7. triennaalin taiteilijoita Poleenissa 2023"
      />

      <section aria-labelledby="facts-title" className="py-20 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionHead eyebrow="Lyhyesti" title="Taiteilijoiden ja taiteen ystävien seura" id="facts-title" />
          <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {[
              ['Perustettu', FACTS.founded],
              ['Rekisteröity', FACTS.registered],
              ['Jäseniä', `${FACTS.members} (${FACTS.membersChecked})`],
              ['Kattojärjestö', FACTS.union],
            ].map(([k, v]) => (
              <div key={k} className="border-t-2 border-ink pt-4">
                <dt className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-graphite">{k}</dt>
                <dd className="mt-2 font-display text-xl font-semibold md:text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ColorBar />

      <section aria-labelledby="history-title" className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow="Vaiheita" title="Seuran tarina lyhyesti" id="history-title">
            Seuran vaiheet on koottu 30- ja 40-vuotishistoriikkeihin sekä juhlavuoden verkkohistoriikkiin, johon jäsenet ovat kirjoittaneet
            muistojaan.
          </SectionHead>
          <ol className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {MILESTONES.map((m) => (
              <li key={m.year} className="bg-paper p-7" data-reveal>
                <p className="font-body text-4xl font-bold text-ember">{m.year}</p>
                <p className="mt-3">{m.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-display font-medium">
            <Link to="/seura/historia" className="link inline-flex min-h-11 items-center gap-1">
              Lue verkkohistoriikki <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            {[HISTORY_40_PDF, RULES_PDF].map((doc) => (
              <span key={doc.file} className="inline-flex items-center gap-2">
                <a href={asset(doc.file)} className="link inline-flex min-h-11 items-center gap-1.5">
                  <FileText aria-hidden="true" className="size-4" /> {doc.title.split(' – ')[0]}
                </a>
                <span className="text-sm font-normal text-graphite">{doc.meta}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="identity-title" className="bg-wash py-20 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="bg-paper p-8 md:p-14">
            <img src={asset('logo.svg')} alt="Pieksämäen Kuvataideseuran logo" width={2225} height={486} loading="lazy" className="h-auto w-full" />
          </div>
          <div>
            <SectionHead eyebrow="Uusi ilme 2025" title="Neljä oranssia, yksi yhteisö" id="identity-title" />
            <div className="mt-6 space-y-4 text-lg text-graphite">
              <p>
                Logo rakentuu yhdistyksen nimestä versaalein, kahdelle riville keskitettynä. Sen neljä oranssin sävyä luovat vaikutelman kuin
                kirjainten osaset läpikuultaisivat lomittain.
              </p>
              <p>
                Ilmeen suunnitteli graafinen suunnittelija Henna Tarkiainen, ja hallitus valitsi sen yksimielisesti. Uudistus kuvastaa ajan
                mukana elävää, avointa ja aktiivista taideyhteisöä.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pappila-title" className="py-20 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <SectionHead eyebrow="Kulttuuriperintö" title="Iso-Pappila kuuluu kaikille" id="pappila-title">
              Seura tekee yhteistyötä Iso-Pappilan tuki ry:n kanssa, jotta Iso-Pappila säilyisi kaupungin omistuksessa ja kulttuurikäytössä.
              Seuran visiossa Iso-Pappila voisi toimia taiteilijaresidenssinä, jonne saapuu taiteilijoita Suomesta ja ulkomailta.
            </SectionHead>
          </div>
          <div className="frame frame-br relative aspect-[16/11]">
            <div className="absolute inset-0 overflow-hidden">
              <ResponsiveImage
                name="iso-pappila"
                fill
                alt="Iso-Pappilan keltainen päärakennus ja nurmipiha kesällä."
                sizes="(min-width: 1312px) 600px, (min-width: 1024px) 46vw, calc(100vw - 2 * var(--page-pad))"
                imgClassName="h-full w-full object-cover object-[50%_35%]"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="board-title" className="on-night bg-night py-20 text-paper md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHead eyebrow="Hallinto" title={BOARD.label} id="board-title">
              Seuran hallitus vastaa toiminnasta ja käsittelee taiteilijajäsenten hakemukset. Seura osallistuu myös Suomen Kuvataidejärjestöjen
              Liiton hallitustyöhön kaudella 2026–2027.
            </SectionHead>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {BOARD.members.map((m) => (
              <li key={m.name} className="border-b border-white/15 py-4">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-apricot">{m.role}</p>
                <p className="mt-1 font-display text-lg font-semibold">{m.name}</p>
                <p className="text-sm text-dim">{m.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="members-title" className="py-20 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead eyebrow="Taiteilijajäseniä" title="Tutustu jäsenten töihin" id="members-title">
            Taiteilijajäsen voi halutessaan julkaista linkin kotisivulleen tai teoksiinsa seuran sivuilla. Ilmoita linkkisi seuran sähköpostiin.
          </SectionHead>
          <ul className="grid gap-x-10 border-t-2 border-ink sm:grid-cols-2">
            {MEMBER_LINKS.map((m) => (
              <li key={m.name} className="border-b border-line">
                <ExternalLink href={m.url} className="group flex min-h-16 items-center justify-between gap-3 py-3">
                  <span>
                    <span className="block font-display text-lg font-semibold group-hover:text-rust">{m.name}</span>
                    <span className="text-sm text-graphite">{m.title ? `${m.title} · ` : ''}{m.label}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="thanks-title" className="bg-wash py-20 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHead eyebrow="Kiitos tuesta" title="Toimintaa ovat tukeneet" id="thanks-title" />
          <ul className="apex-list grid gap-x-10 gap-y-3 text-lg sm:grid-cols-2">
            {SUPPORTERS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="soc-cta-title" className="py-20 md:py-24">
        <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 id="soc-cta-title" className="display-md max-w-2xl">
            Seuraavat vuosikymmenet tehdään yhdessä – tule mukaan.
          </h2>
          <CtaLink to="/jasenyys" location="society_bottom">
            Liity jäseneksi
          </CtaLink>
        </div>
      </section>
    </>
  )
}
