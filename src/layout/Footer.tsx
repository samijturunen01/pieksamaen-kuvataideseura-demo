import { Link } from 'react-router'
import { ColorBar } from '../components/ui'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { asset } from '../core/runtime'
import { CONTACT, VENUES } from '../data/content'

const footerLinks = [
  { to: '/nayttelyt', label: 'Näyttelyt' },
  { to: '/taiteilijoille', label: 'Taiteilijoille' },
  { to: '/taiteilijoille/tyohuone', label: 'Työhuone' },
  { to: '/kurssit', label: 'Kurssit ja tapahtumat' },
  { to: '/jasenyys', label: 'Jäsenyys' },
  { to: '/seura', label: 'Seura' },
  { to: '/seura/historia', label: 'Historia' },
  { to: '/yhteystiedot', label: 'Yhteystiedot' },
]

const venueIds = ['veturitori', 'abeli', 'kirjasto', 'poleeni'] as const

export function Footer() {
  return (
    <footer className="on-night bg-night text-paper">
      <ColorBar />
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_1.3fr_1fr_0.8fr] lg:gap-10">
        <div>
          <img src={asset('logo.svg')} alt="Pieksämäen Kuvataideseura" width={2225} height={486} loading="lazy" className="h-auto w-[15rem]" />
          <p className="mt-6 max-w-sm text-dim">
            Paikkakuntamme ammattitaiteilijoiden ja taiteenharrastajien yhteinen yhdistys – kuvataiteen edistämiseksi Pieksämäen seudulla
            joulukuusta 1966.
          </p>
          <p className="mt-6 font-display text-lg font-semibold text-apricot">Taide yhdistää. Taide inspiroi. Taide kuuluu kaikille.</p>
        </div>

        <div>
          <h2 className="eyebrow">Yhteystiedot</h2>
          <ul className="mt-4 space-y-2 font-display">
            <li>
              <EmailLink email={CONTACT.email} location="footer" className="link text-[0.95rem] [overflow-wrap:anywhere]">
                {CONTACT.email}
              </EmailLink>
            </li>
            <li>
              <PhoneLink phone={CONTACT.phone} location="footer" className="link">
                {CONTACT.phone}
              </PhoneLink>
              <span className="block text-sm text-dim">
                {CONTACT.phoneHours}, muulloin tekstiviestillä
              </span>
            </li>
          </ul>
          <p className="mt-5 text-sm text-dim">
            Postiosoite: {CONTACT.postal.street}, {CONTACT.postal.postalCode} {CONTACT.postal.city}
            <br />
            Y-tunnus {CONTACT.businessId}
          </p>
          <ul className="mt-5 flex gap-4 font-display text-sm">
            <li>
              <ExternalLink href={CONTACT.facebook} className="link">
                Facebook
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={CONTACT.instagram} className="link">
                Instagram
              </ExternalLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow">Näyttelypaikat</h2>
          <ul className="mt-4 space-y-3">
            {venueIds.map((id) => (
              <li key={id}>
                <span className="block font-display font-medium">{VENUES[id].name}</span>
                <span className="text-sm text-dim">{VENUES[id].street}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow">Sivusto</h2>
          <ul className="mt-4 space-y-1 font-display">
            {footerLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-flex min-h-9 items-center text-paper underline-offset-4 hover:text-apricot hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 font-display text-sm text-dim md:flex-row md:items-center md:justify-between">
          <p>© Pieksämäen Kuvataideseura ry</p>
          <PrivacyLink className="link" />
          <DemoNotice className="text-dim [&_strong]:font-semibold [&_strong]:text-apricot">
            – uudistetun verkkosivuston luonnos, ei seuran virallinen sivusto.
          </DemoNotice>
        </div>
      </div>
    </footer>
  )
}
