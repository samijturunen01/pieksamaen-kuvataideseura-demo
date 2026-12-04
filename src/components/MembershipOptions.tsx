import { CtaLink } from './ui'
import { MEMBERSHIP, PRICES } from '../data/content'

const OPTIONS = [
  {
    id: 'kannattajajasen',
    label: MEMBERSHIP.supporter.label,
    price: MEMBERSHIP.supporter.price,
    who: 'Kaikille kuvataiteen ystäville. Ei vaadi aktiivista osallistumista.',
    benefits: [
      'Jäsentiedotteet näyttelyistä, työpajoista ja retkistä',
      'Voit tuoda 1–3 teosta seuran kesänäyttelyyn maksutta',
      'Maksuton Kuukauden taiteilija -näyttelyvuoro pääkirjastossa',
      `Jäsenhinta vuosinäyttelyyn (${PRICES.annualFeeMember} € / muille ${PRICES.annualFeeOther} €) ja esimerkiksi kesän 2025 maalauskurssille`,
    ],
    how: 'Liityt maksamalla jäsenmaksun.',
    tone: 'bg-apricot',
  },
  {
    id: 'taiteilijajasen',
    label: MEMBERSHIP.artist.label,
    price: MEMBERSHIP.artist.price,
    who: 'Ammattikoulutetuille taiteilijoille ja harrastajille, joiden töitä on ollut kahdessa jurytetyssä näyttelyssä.',
    benefits: [
      `Galleria Veturitori jäsenhintaan ${PRICES.veturitoriMember} € / 2 kk (muille ${PRICES.veturitoriOther} €)`,
      'Maksuton Kuukauden taiteilija -näyttelyvuoro pääkirjastossa',
      `Vuosinäyttelyyn ${PRICES.annualFeeMember} € (muille ${PRICES.annualFeeOther} €), kesänäyttelyyn maksutta`,
      'Halutessasi nimesi ja linkkisi seuran jäsensivulle',
    ],
    how: 'Haet hallitukselta sähköpostilla tai kirjeellä.',
    tone: 'bg-ember',
  },
] as const

/** The two personal membership types side by side, plus the company option. */
export function MembershipOptions({ location }: { location: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr_0.8fr]">
      {OPTIONS.map((o) => (
        <article key={o.id} className="panel relative flex flex-col p-7 md:p-9">
          <span aria-hidden="true" className={`absolute left-0 top-0 h-full w-1.5 ${o.tone}`} />
          <h3 className="font-display text-2xl font-semibold">{o.label}</h3>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="font-body text-5xl font-bold tracking-tight">{o.price} €</span>
            <span className="text-graphite">/ vuosi</span>
          </p>
          <p className="mt-4 text-graphite">{o.who}</p>
          <ul className="apex-list mt-6 space-y-2.5">
            {o.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-4 font-display text-sm font-medium text-graphite">{o.how}</p>
          <div className="mt-6 flex-1 content-end">
            <CtaLink to={`/yhteystiedot?aihe=jasenyys&laji=${o.id}#lomake`} variant={o.id === 'kannattajajasen' ? 'primary' : 'secondary'} location={location}>
              {o.id === 'kannattajajasen' ? 'Liity kannattajajäseneksi' : 'Hae taiteilijajäseneksi'}
            </CtaLink>
          </div>
        </article>
      ))}
      <article className="relative flex flex-col bg-night p-7 text-paper md:p-9 on-night">
        <h3 className="font-display text-2xl font-semibold">Yritykset ja mesenaatit</h3>
        <p className="mt-2 flex items-baseline gap-2">
          <span className="font-body text-5xl font-bold tracking-tight">{MEMBERSHIP.company.price} €</span>
          <span className="text-dim">/ vuosi</span>
        </p>
        <p className="mt-4 text-dim">
          Yrityksen kannattajajäsenmaksu on 100 euroa, ja seuraa voi tukea myös mesenaattina. Tuki ylläpitää työhuonetta, nuorten taideopetusta ja
          näyttelytoimintaa. Kiitoksena logonne ja maininta seuran verkkosivuilla, somessa ja tiedotteissa.
        </p>
        <div className="mt-8 flex-1 content-end">
          <CtaLink to="/yhteystiedot?aihe=jasenyys&laji=yritys#lomake" variant="secondary" location={location}>
            Kysy yhteistyöstä
          </CtaLink>
        </div>
      </article>
    </div>
  )
}
