import { glyphA } from '../data/glyph'

/**
 * The wordmark's "Ä" as four colour layers (decorative). With `register`, the layers carry the
 * classes of the signature hero moment (src/styles/index.css → "Kohdistus"): they come into
 * register on a fresh home page load and are simply in place everywhere else.
 */
export function GlyphA({ className = '', register = false, blend = false }: { className?: string; register?: boolean; blend?: boolean }) {
  const layer = (name: string) => (register ? `reg-layer reg-${name}` : undefined)
  return (
    <svg
      viewBox={`-2 -2 ${glyphA.width + 4} ${glyphA.height + 4}`}
      className={className}
      aria-hidden="true"
      focusable="false"
      style={blend ? { mixBlendMode: 'multiply' } : undefined}
    >
      <path className={layer('base')} fill="#EF7E3A" d={glyphA.base} />
      <path className={layer('light')} fill="#F6A957" d={glyphA.light} />
      <path className={layer('deep')} fill="#EC6502" d={glyphA.deep} />
      <path className={register ? 'reg-dots' : undefined} fill="#EF7B00" d={glyphA.dots} />
    </svg>
  )
}
