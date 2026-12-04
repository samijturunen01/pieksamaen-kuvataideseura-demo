import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ctaClick } from '../core/media/links'

/** The logo's four oranges side by side – a printer's colour control strip. */
export function ColorBar({ className = '' }: { className?: string }) {
  return (
    <div className={`colorbar ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  )
}

/** Internal call-to-action link styled as a button. */
export function CtaLink({
  to,
  children,
  variant = 'primary',
  location,
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  /** Analytics location label (no personal data). */
  location: string
  className?: string
}) {
  return (
    <Link to={to} className={`btn btn-${variant} ${className}`} onClick={ctaClick(location, typeof children === 'string' ? children : to)}>
      {children}
      <ArrowRight aria-hidden="true" className="arrow size-[1.1em]" strokeWidth={2.25} />
    </Link>
  )
}

/** Section heading with eyebrow; the eyebrow is decorative context, the h2 carries the meaning. */
export function SectionHead({
  eyebrow,
  title,
  children,
  id,
  className = '',
  level = 2,
}: {
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  id?: string
  className?: string
  level?: 2 | 3
}) {
  const H = level === 2 ? 'h2' : 'h3'
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <H id={id} className="display-lg">
        {title}
      </H>
      {children && <div className="lead mt-5 text-graphite [.on-night_&]:text-dim">{children}</div>}
    </div>
  )
}

/** Small fact row: label + value. */
export function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line pt-3 [.on-night_&]:border-white/15">
      <dt className="font-display text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-graphite [.on-night_&]:text-dim">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  )
}

/** Visible breadcrumb for nested pages (structured data comes from the route registry). */
export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Murupolku" className="font-display text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-graphite">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.to ? (
              <Link to={item.to} className="underline-offset-4 hover:text-ink hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
