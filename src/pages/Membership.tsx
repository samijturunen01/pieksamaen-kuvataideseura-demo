import { Check, Copy, Plus } from 'lucide-react'
import { useState } from 'react'
import { MembershipOptions } from '../components/MembershipOptions'
import { PageHero } from '../components/PageHero'
import { ColorBar, CtaLink, SectionHead } from '../components/ui'
import { track } from '../core/analytics'
import { EmailLink } from '../core/media/links'
import { CONTACT, FACTS, MEMBERSHIP, REFERENCES } from '../data/content'
import { MEMBERSHIP_FAQ } from '../data/faq'

function CopyValue({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/15 py-4">
      <div>
        <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-dim">{label}</p>
        <p className="mt-1 font-display text-xl font-semibold tabular-nums tracking-wide text-paper md:text-2xl">{value}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard?.writeText(value.replace(/\s/g, label === 'Saaja' ? ' ' : '')).then(() => {
            setCopied(true)
            track('cta_click', { location: 'membership_payment', label: `copy_${label}` })
            window.setTimeout(() => setCopied(false), 2200)
          })
        }}
        className="flex min-h-11 shrink-0 items-center gap-2 px-3 font-display text-sm font-medium text-apricot ring-1 ring-white/25 hover:ring-apricot"
      >
        {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
        <span aria-live="polite">{copied ? 'Kopioitu' : 'Kopioi'}</span>
        <span className="sr-only">: {label}</span>
      </button>
    </div>
  )
}

export default function Membership() {
  return (
    <>
      <PageHero
        eyebrow="Jäsenyys"
        title="Liity Pieksämäen Kuvataideseuraan"
        lead={
          <p>
            Seurassa on {FACTS.members} jäsentä: ammattitaiteilijoita, taiteenharrastajia sekä kunnia- ja kannattajajäseniä. Kannattajajäsenenä tuet
            paikallista kuvataidetta ja pysyt ajan tasalla – taiteilijajäsenenä saat näyttelytilat edullisemmin.
          </p>
        }
        image="iso-pappila"
        alt="Leveälierinen hattu päässä seisova taiteenystävä Iso-Pappilan pihalla kesäisenä päivänä, taustalla keltainen päärakennus."
        caption="Kaikille avoin kuvataidepäivä Iso-Pappilassa kesällä 2026. Kuva: Saila Korhonen"
      >
        <CtaLink to="/yhteystiedot?aihe=jasenyys#lomake" location="membership_hero">
          Lähetä jäsenhakemus
        </CtaLink>
      </PageHero>

      <section aria-labelledby="options-title" className="py-20 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Jäsenlajit" title="Kolme tapaa kuulua joukkoon" id="options-title">
            Valitse itsellesi sopiva. Jäsenyys ei velvoita mihinkään – mutta avaa ovet näyttelyihin, kursseille ja yhteisöön.
          </SectionHead>
          <div className="mt-12">
            <MembershipOptions location="membership_options" />
          </div>
        </div>
      </section>

      <ColorBar />

      <section aria-labelledby="how-title" className="on-night bg-night text-paper">
        <div className="wrap grid gap-14 py-20 md:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Näin liityt</p>
            <h2 id="how-title" className="display-lg mt-4">
              Kannattajaksi maksamalla, taiteilijaksi hakemalla
            </h2>
            <ol className="mt-10 space-y-8">
              <li className="grid grid-cols-[3rem_1fr] gap-4">
                <span aria-hidden="true" className="font-body text-5xl font-bold leading-none text-apricot">
                  1
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">Kannattajajäsen: maksa jäsenmaksu</h3>
                  <p className="mt-2 text-dim">
                    Maksa {MEMBERSHIP.supporter.price} € (yritykset {MEMBERSHIP.company.price} €) oheisilla tiedoilla. Lähetä samalla yhteystietosi
                    lomakkeella tai sähköpostilla jäsentiedotteita varten.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[3rem_1fr] gap-4">
                <span aria-hidden="true" className="font-body text-5xl font-bold leading-none text-apricot">
                  2
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">Taiteilijajäsen: hae hallitukselta</h3>
                  <p className="mt-2 text-dim">
                    Lähetä hakemus sähköpostilla tai kirjeellä ja kerro taustastasi: koulutus, näyttelyt ja taiteellinen toiminta. Taiteilijajäsenen
                    jäsenmaksu on {MEMBERSHIP.artist.price} € vuodessa.
                  </p>
                </div>
              </li>
            </ol>
            <p className="mt-10 text-dim">
              Kysyttävää? Soita {CONTACT.phone} ({CONTACT.phoneHours}) tai kirjoita{' '}
              <EmailLink email={CONTACT.email} location="membership_how" className="link break-all">
                {CONTACT.email}
              </EmailLink>
              .
            </p>
          </div>
          <div className="self-start bg-night-2 p-7 md:p-10">
            <h3 className="font-display text-2xl font-semibold">Maksutiedot</h3>
            <p className="mt-2 text-dim">Kannattaja- ja taiteilijajäsenmaksu</p>
            <div className="mt-6">
              <CopyValue label="Saaja" value="Pieksämäen Kuvataideseura ry" />
              <CopyValue label="Tilinumero" value={CONTACT.iban} />
              <CopyValue label="Viite" value={REFERENCES.membership} />
            </div>
            <p className="mt-6 text-sm text-dim">Summa: kannattajajäsen 26 €, taiteilijajäsen 35 €, yritys 100 € vuodessa.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHead eyebrow="Usein kysyttyä" title="Kysymyksiä jäsenyydestä" id="faq-title">
            Etkö löydä vastausta? Kysy suoraan – vastaamme mielellämme.
          </SectionHead>
          <div className="border-t-2 border-ink">
            {MEMBERSHIP_FAQ.map((f) => (
              <details key={f.question} className="faq border-b border-line">
                <summary className="flex min-h-16 items-center justify-between gap-6 py-4 font-display text-lg font-semibold md:text-xl">
                  {f.question}
                  <Plus aria-hidden="true" className="faq-icon size-6 shrink-0 text-ember" />
                </summary>
                <p className="pb-6 pr-10 text-graphite">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="mem-cta-title" className="pb-24">
        <div className="wrap">
          <div className="grid gap-8 bg-wash p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
            <div>
              <h2 id="mem-cta-title" className="display-md">
                Valmis liittymään?
              </h2>
              <p className="mt-3 max-w-2xl text-graphite">Lähetä viesti lomakkeella ja kerro, mihin jäsenlajiin haluat liittyä. Taiteilijajäsenhakemus osoitetaan seuran hallitukselle.</p>
            </div>
            <CtaLink to="/yhteystiedot?aihe=jasenyys#lomake" location="membership_bottom">
              Lähetä jäsenhakemus
            </CtaLink>
          </div>
        </div>
      </section>
    </>
  )
}
