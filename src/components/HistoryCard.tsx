import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { coverOf, historyPath, type HistoryArticle } from '../data/history/articles'

/** Card of one history article: cover band (decorative), author, title, excerpt. The whole card is the link. */
export function HistoryCard({ article: a, headingLevel = 3 }: { article: HistoryArticle; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <Link to={historyPath(a.slug)} className="group flex h-full flex-col bg-paper shadow-[0_1px_0_var(--color-line)] transition-shadow hover:shadow-[0_0_0_2px_var(--color-ember)]">
      <div className="relative aspect-[12/5] overflow-hidden bg-wash">
        <ResponsiveImage
          name={coverOf(a) as ImageName}
          fill
          alt=""
          sizes="(min-width: 1312px) 400px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 2 * var(--page-pad))"
          imgClassName={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${a.texture ? '' : 'object-[50%_30%]'}`}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {a.author && <p className="font-display text-sm font-semibold text-rust">{a.author}</p>}
        <H className="mt-1 font-display text-lg font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">{a.title}</H>
        <p className="mt-3 flex-1 text-[0.95rem] text-graphite">{a.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-medium text-ink">
          Lue kirjoitus <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
