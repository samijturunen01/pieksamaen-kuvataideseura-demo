import type { ReactNode } from 'react'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { Crumbs } from './ui'

/** Header band of a subpage: title + lead, optional photo with the tonal corner of the logo. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  alt = '',
  caption,
  crumbs,
  children,
}: {
  eyebrow: string
  title: ReactNode
  lead: ReactNode
  image?: ImageName
  alt?: string
  caption?: string
  crumbs?: { label: string; to?: string }[]
  children?: ReactNode
}) {
  return (
    <section className="border-b border-line bg-wash">
      <div className={`wrap grid gap-10 pb-14 pt-10 md:pb-20 md:pt-14 ${image ? 'lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-14' : ''}`}>
        <div>
          {crumbs && <Crumbs items={crumbs} />}
          <p className={`eyebrow ${crumbs ? 'mt-8' : ''}`}>{eyebrow}</p>
          <h1 className="mt-4 text-[clamp(2.4rem,1.5rem+3.6vw,4.4rem)] font-[650] leading-[1.02] tracking-[-0.025em]">{title}</h1>
          <div className="lead mt-6 max-w-2xl text-graphite">{lead}</div>
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <figure>
            <div className="frame frame-br relative aspect-[4/3] bg-paper">
              <div className="absolute inset-0 overflow-hidden">
                <ResponsiveImage
                  name={image}
                  priority
                  fill
                  alt={alt}
                  sizes="(min-width: 1312px) 580px, (min-width: 1024px) 44vw, calc(100vw - 2 * var(--page-pad))"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>
            {caption && <figcaption className="mt-3 font-display text-xs text-graphite">{caption}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
