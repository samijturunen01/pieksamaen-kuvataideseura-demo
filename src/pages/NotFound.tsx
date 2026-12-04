import { Link } from 'react-router'
import { GlyphA } from '../components/Glyph'
import { ColorBar, CtaLink } from '../components/ui'

const LINKS = [
  { to: '/nayttelyt', label: 'Näyttelyt', text: 'Mitä on nyt esillä' },
  { to: '/taiteilijoille', label: 'Taiteilijoille', text: 'Näyttelytilat ja työhuone' },
  { to: '/kurssit', label: 'Kurssit', text: 'Kurssit, tapahtumat ja retket' },
  { to: '/jasenyys', label: 'Jäsenyys', text: 'Liity jäseneksi' },
] as const

export default function NotFound() {
  return (
    <>
      <section className="relative overflow-hidden bg-wash">
        <div className="wrap grid gap-10 py-20 md:grid-cols-[1.4fr_1fr] md:items-center md:py-28">
          <div>
            <p className="eyebrow">Virhe 404</p>
            <h1 className="mt-4 text-[clamp(2.4rem,1.5rem+3.6vw,4.4rem)] font-[650] leading-[1.02] tracking-[-0.025em]">
              Tämä sivu jäi kohdistamatta
            </h1>
            <p className="lead mt-6 max-w-xl text-graphite">
              Hakemaasi sivua ei löytynyt – ehkä osoite on muuttunut uudistuksen yhteydessä. Palaa etusivulle tai valitse alta, mitä etsit.
            </p>
            <div className="mt-8">
              <CtaLink to="/" location="404">
                Etusivulle
              </CtaLink>
            </div>
          </div>
          <div aria-hidden="true" className="relative mx-auto w-48 md:w-64">
            {/* The layers deliberately out of register – a misprint */}
            <GlyphA className="absolute inset-0 w-full translate-x-[-10%] translate-y-[6%] opacity-40" />
            <GlyphA className="relative w-full" />
          </div>
        </div>
      </section>
      <ColorBar />
      <section className="py-16 md:py-20">
        <div className="wrap">
          <h2 className="display-md">Suosittuja sivuja</h2>
          <ul className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {LINKS.map((l) => (
              <li key={l.to} className="bg-paper">
                <Link to={l.to} className="block h-full p-6 hover:bg-wash">
                  <span className="block font-display text-xl font-semibold">{l.label}</span>
                  <span className="mt-1 block text-graphite">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
