import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { useIsClient } from '../core/hooks/useIsClient'
import { dayKey, exhibitionsOn, REFERENCE_DAY, slotLabel, slotOn, VENUES, type ProgrammeId, type VenueId } from '../data/content'

const TONE: Record<VenueId, string> = {
  poleeni: 'bg-ember',
  veturitori: 'bg-coral',
  abeli: 'bg-apricot',
  kirjasto: 'bg-flame',
  'iso-pappila': 'bg-apricot',
  tyohuone: 'bg-coral',
}

const VENUE_PAGE: Partial<Record<VenueId, string>> = {
  veturitori: '/taiteilijoille/galleria-veturitori',
  abeli: '/taiteilijoille/galleria-abeli',
  kirjasto: '/taiteilijoille/kuukauden-taiteilija',
}

interface Item {
  key: string
  venue: VenueId
  where: string
  title: string
  detail?: string
  dates: string
}

/** Today's date in the browser; the prerendered HTML shows the programme as of the content check. */
export function useToday(): string {
  const client = useIsClient()
  return client ? dayKey(new Date()) : REFERENCE_DAY
}

export function currentItems(day: string): Item[] {
  const items: Item[] = exhibitionsOn(day).map((e) => ({
    key: e.id,
    venue: e.venue,
    where: e.where ?? VENUES[e.venue].name,
    title: e.title,
    detail: e.subtitle,
    dates: e.dates,
  }))
  const programmes: ProgrammeId[] = ['veturitori', 'abeli', 'kirjasto']
  for (const p of programmes) {
    const s = slotOn(p, day)
    if (!s) continue
    items.push({
      key: `${p}-${s.year}-${s.from}`,
      venue: p,
      where: p === 'kirjasto' ? 'Kuukauden taiteilija, pääkirjasto' : VENUES[p].name,
      title: s.title ? `${s.artist}: ${s.title}` : s.artist,
      detail: s.note,
      dates: slotLabel(s),
    })
  }
  return items
}

/** "Nyt esillä" – what the association has on view today, across all venues. */
export function NowShowing({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const day = useToday()
  const items = currentItems(day)
  const H = headingLevel === 2 ? 'h2' : 'h3'
  if (!items.length) {
    return <p className="text-graphite">Tällä hetkellä ohjelmassa ei ole julkaistuja näyttelyitä. Katso tulevat näyttelyt alempaa.</p>
  }
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((it) => {
        const page = VENUE_PAGE[it.venue]
        const v = VENUES[it.venue]
        return (
          <li key={it.key} className="grid gap-x-8 gap-y-2 py-6 md:grid-cols-[13rem_1fr_auto] md:items-baseline">
            <p className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.1em] text-graphite">
              <span aria-hidden="true" className={`inline-block h-3.5 w-2 ${TONE[it.venue]}`} />
              {it.where}
            </p>
            <div>
              <H className="font-display text-2xl font-semibold leading-tight md:text-[1.75rem]">{it.title}</H>
              {it.detail && <p className="mt-1 text-graphite">{it.detail}</p>}
              <p className="mt-1 text-sm text-graphite">
                {v.street}, {v.city}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 md:flex-col md:items-end">
              <p className="font-display font-semibold text-rust">{it.dates}</p>
              {page && (
                <Link to={page} className="inline-flex min-h-11 items-center gap-1 font-display text-sm font-medium underline-offset-4 hover:underline md:min-h-0">
                  Tietoa tilasta
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
