import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { MONTHS, PROGRAMME_CHECKED, PROGRAMMES, slotLabel, type ProgrammeId, type Slot } from '../data/content'
import { useToday } from './NowShowing'

const TABS: { id: ProgrammeId; label: string; page: string }[] = [
  { id: 'veturitori', label: 'Galleria Veturitori', page: '/taiteilijoille/galleria-veturitori' },
  { id: 'abeli', label: 'Galleria Abeli', page: '/taiteilijoille/galleria-abeli' },
  { id: 'kirjasto', label: 'Kuukauden taiteilija', page: '/taiteilijoille/kuukauden-taiteilija' },
]

function state(s: Slot, day: string): 'now' | 'past' | 'future' {
  const [y, m] = day.split('-').map(Number)
  const cur = y * 12 + m
  if (s.year * 12 + s.to < cur) return 'past'
  if (s.year * 12 + s.from > cur) return 'future'
  return 'now'
}

/** One programme as a list of two-month slots; the current slot is marked. */
export function ProgrammeList({ id, fromYear = 2026 }: { id: ProgrammeId; fromYear?: number }) {
  const day = useToday()
  const years = [...new Set(PROGRAMMES[id].filter((s) => s.year >= fromYear).map((s) => s.year))]
  return (
    <div className="grid gap-10 md:grid-cols-2">
      {years.map((year) => (
        <div key={year}>
          <h3 className="font-body text-4xl font-bold text-ink/90">{year}</h3>
          <ol className="mt-4 border-t-2 border-ink">
            {PROGRAMMES[id]
              .filter((s) => s.year === year)
              .map((s) => {
                const st = state(s, day)
                return (
                  <li
                    key={`${s.year}-${s.from}`}
                    className={`grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3 ${st === 'past' ? 'text-graphite' : ''} ${st === 'now' ? 'bg-wash' : ''}`}
                  >
                    <span className="pl-2 font-display text-sm font-medium capitalize">
                      {s.from === s.to ? MONTHS[s.from - 1] : slotLabel(s).replace(` ${s.year}`, '')}
                    </span>
                    <span>
                      {s.artist ? (
                        <>
                          <span className="font-display font-semibold">{s.artist}</span>
                          {s.title && <span className="italic"> – {s.title}</span>}
                          {s.note && <span className="block text-sm text-graphite">{s.note}</span>}
                        </>
                      ) : st === 'past' ? (
                        <span className="text-graphite">–</span>
                      ) : (
                        <span className="font-display text-sm font-semibold uppercase tracking-[0.1em] text-rust">Vapaa vuoro</span>
                      )}
                      {st === 'now' && <span className="ml-2 inline-block bg-ember px-2 py-0.5 font-display text-xs font-semibold text-ink">Nyt esillä</span>}
                    </span>
                  </li>
                )
              })}
          </ol>
        </div>
      ))}
    </div>
  )
}

export function ProgrammeTabs() {
  const [active, setActive] = useState(0)
  const base = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : dir ? (active + dir + TABS.length) % TABS.length : -1
    if (to < 0) return
    e.preventDefault()
    setActive(to)
    refs.current[to]?.focus()
  }
  return (
    <div>
      <div role="tablist" aria-label="Näyttelypaikan ohjelma" className="flex flex-wrap gap-2" onKeyDown={onKey}>
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            role="tab"
            type="button"
            id={`${base}-tab-${t.id}`}
            aria-controls={`${base}-panel-${t.id}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`min-h-11 px-4 py-2 font-display font-semibold transition-colors ${
              active === i ? 'bg-ink text-paper' : 'bg-paper text-ink ring-1 ring-line hover:ring-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {TABS.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-panel-${t.id}`}
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={active !== i}
          tabIndex={0}
          className="mt-10"
        >
          <ProgrammeList id={t.id} />
          <p className="mt-6 text-sm text-graphite">
            Ohjelma seuran julkaiseman tiedon mukaan ({PROGRAMME_CHECKED}). Vapaita vuoroja voi tiedustella –{' '}
            <Link to={t.page} className="link font-display">
              {t.label}: hinnat ja varaaminen
            </Link>
            .
          </p>
        </div>
      ))}
    </div>
  )
}
