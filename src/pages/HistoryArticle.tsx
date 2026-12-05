import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Fragment, lazy, type ComponentType, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ColorBar, CtaLink, Crumbs } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { articleRouteId, coverOf, HISTORY_ARTICLES, historyPath, type HistoryArticle } from '../data/history/articles'

/** Inline text: plain string ("\n" = line break), bold, italic or an external link. */
type Inline = string | ['b', string] | ['i', string] | ['a', string, string]
interface Picture {
  img: string
  alt: string
  caption?: string
}
type Block = { p: Inline[] } | { h: string } | Picture | { gallery: Picture[] }

/**
 * Article bodies are one JSON chunk each: a visitor downloads only the article they open. The
 * prerendered HTML already contains the full text (prerendering waits for React.lazy), so the page
 * is complete and indexable without JavaScript.
 */
const bodyLoaders = import.meta.glob<{ default: Block[] }>('../data/history/bodies/*.json')

const bodies: Record<string, ComponentType> = Object.fromEntries(
  HISTORY_ARTICLES.map((a) => {
    const load = bodyLoaders[`../data/history/bodies/${a.slug}.json`]
    if (!load) throw new Error(`No body for history article "${a.slug}"`)
    return [a.slug, lazy(async () => ({ default: bodyComponent((await load()).default) }))]
  }),
)

const isPicture = (b: Block): b is Picture => 'img' in b

/** Consecutive single pictures (e.g. a row of paintings) are laid out side by side, not in one long column. */
function groupPictures(blocks: Block[]): Array<Block | Picture[]> {
  const out: Array<Block | Picture[]> = []
  for (const b of blocks) {
    const last = out.at(-1)
    if (isPicture(b) && Array.isArray(last)) last.push(b)
    else if (isPicture(b)) out.push([b])
    else out.push(b)
  }
  return out.map((item) => (Array.isArray(item) && item.length === 1 ? item[0] : item))
}

function bodyComponent(blocks: Block[]): ComponentType {
  const items = groupPictures(blocks)
  return function ArticleBody() {
    return <>{items.map((item, i) => (Array.isArray(item) ? <PictureGrid key={i} pictures={item} /> : renderBlock(item, i)))}</>
  }
}

/** Artworks keep their whole picture (no cropping); captions under each. */
function PictureGrid({ pictures }: { pictures: Picture[] }) {
  return (
    <div className="!my-10 grid items-start gap-x-6 gap-y-8 sm:grid-cols-2">
      {pictures.map((pic) => (
        <figure key={pic.img}>
          <ResponsiveImage
            name={pic.img as ImageName}
            alt={pic.alt}
            sizes="(min-width: 800px) 348px, (min-width: 640px) calc(50vw - 2.5rem), calc(100vw - 2 * var(--page-pad))"
            imgClassName="mx-auto h-auto max-h-[28rem] w-auto max-w-full"
          />
          {pic.caption && <figcaption className="mt-2 whitespace-pre-line text-center font-display text-sm text-graphite">{pic.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function renderInline(parts: Inline[]): ReactNode {
  return parts.map((part, i) => {
    if (typeof part === 'string') return <Fragment key={i}>{withBreaks(part)}</Fragment>
    if (part[0] === 'b') return <strong key={i}>{withBreaks(part[1])}</strong>
    if (part[0] === 'i') return <em key={i}>{withBreaks(part[1])}</em>
    return (
      <ExternalLink key={i} href={part[2]} className="link">
        {part[1]}
      </ExternalLink>
    )
  })
}

function withBreaks(text: string): ReactNode {
  const lines = text.split('\n')
  return lines.map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ))
}

function Figure({ pic, sizes }: { pic: Picture; sizes: string }) {
  return (
    <figure className="my-10">
      <ResponsiveImage name={pic.img as ImageName} alt={pic.alt} sizes={sizes} imgClassName="mx-auto h-auto max-h-[80vh] w-auto max-w-full" />
      {pic.caption && <figcaption className="mt-3 whitespace-pre-line text-center font-display text-sm text-graphite">{pic.caption}</figcaption>}
    </figure>
  )
}

const TEXT_SIZES = '(min-width: 800px) 720px, calc(100vw - 2 * var(--page-pad))'

function renderBlock(b: Block, key: number): ReactNode {
  if ('p' in b) return <p key={key}>{renderInline(b.p)}</p>
  if ('h' in b)
    return (
      <h2 key={key} className="!mt-12 font-display text-2xl font-semibold leading-snug">
        {b.h}
      </h2>
    )
  if ('gallery' in b)
    return (
      <div key={key} className="my-10 grid gap-4 sm:grid-cols-2">
        {b.gallery.map((pic) => (
          <figure key={pic.img} className="overflow-hidden bg-wash">
            <ResponsiveImage
              name={pic.img as ImageName}
              alt={pic.alt}
              sizes="(min-width: 800px) 352px, (min-width: 640px) calc(50vw - 2rem), calc(100vw - 2 * var(--page-pad))"
              imgClassName="aspect-[4/3] h-auto w-full object-cover"
            />
            {pic.caption && <figcaption className="p-2 text-sm text-graphite">{pic.caption}</figcaption>}
          </figure>
        ))}
      </div>
    )
  return <Figure key={key} pic={b} sizes={TEXT_SIZES} />
}

function ArticlePage({ article: a }: { article: HistoryArticle }) {
  const Body = bodies[a.slug]
  const index = HISTORY_ARTICLES.indexOf(a)
  const prev = HISTORY_ARTICLES[index - 1]
  const next = HISTORY_ARTICLES[index + 1]
  return (
    <>
      <div className="relative h-24 overflow-hidden bg-wash md:h-32" aria-hidden="true">
        <ResponsiveImage
          name={(a.texture ? coverOf(a) : 'tekstuuri-2') as ImageName}
          fill
          alt=""
          priority
          sizes="100vw"
          imgClassName="h-full w-full object-cover"
        />
      </div>
      <article aria-labelledby="article-title">
        <div className="border-b border-line bg-paper">
          <div className="wrap max-w-[52rem] pb-10 pt-8 md:pb-14 md:pt-10">
            <Crumbs items={[{ label: 'Seura', to: '/seura' }, { label: 'Historia', to: '/seura/historia' }, { label: a.title }]} />
            <p className="eyebrow mt-8">{a.kind === 'essee' ? 'Essee' : 'Jäsenten muistot'}</p>
            <h1 id="article-title" className="mt-4 text-[clamp(2rem,1.4rem+2.6vw,3.4rem)] font-[650] leading-[1.06] tracking-[-0.02em]">
              {a.title}
            </h1>
            {a.author && <p className="mt-5 font-display text-lg font-medium text-rust">{a.author}</p>}
          </div>
        </div>
        <div className="wrap max-w-[52rem] py-12 md:py-16">
          <div className="space-y-5 text-[1.0625rem] leading-[1.75] md:text-lg">
            {/* No Suspense boundary on purpose: the body is then part of the prerendered shell (complete
                HTML, no streamed fallback), hydration keeps that HTML until the chunk has loaded, and a
                client-side navigation (a transition) keeps the previous page until the article is ready. */}
            <Body />
          </div>
          <p className="mt-14 border-t border-line pt-6 text-sm text-graphite">
            Kirjoitus on osa Pieksämäen Kuvataideseuran 60-vuotisjuhlavuoden verkkohistoriikkia.
          </p>
        </div>
      </article>

      <ColorBar />

      <nav aria-label="Muut historiikin kirjoitukset" className="bg-wash py-12 md:py-16">
        <div className="wrap grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-center">
          <div>
            {prev && (
              <Link to={historyPath(prev.slug)} className="group inline-flex min-h-11 items-start gap-3">
                <ArrowLeft aria-hidden="true" className="mt-1 size-5 shrink-0 transition-transform group-hover:-translate-x-1" />
                <span>
                  <span className="block font-display text-sm text-graphite">Edellinen</span>
                  <span className="font-display font-semibold group-hover:underline group-hover:underline-offset-4">{prev.title}</span>
                </span>
              </Link>
            )}
          </div>
          <Link to="/seura/historia" className="btn btn-secondary justify-self-start md:justify-self-center">
            Kaikki kirjoitukset
          </Link>
          <div className="md:text-right">
            {next && (
              <Link to={historyPath(next.slug)} className="group inline-flex min-h-11 items-start gap-3 md:flex-row-reverse">
                <ArrowRight aria-hidden="true" className="mt-1 size-5 shrink-0 transition-transform group-hover:translate-x-1" />
                <span>
                  <span className="block font-display text-sm text-graphite">Seuraava</span>
                  <span className="font-display font-semibold group-hover:underline group-hover:underline-offset-4">{next.title}</span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </nav>

      <section aria-labelledby="article-cta-title" className="py-16 md:py-20">
        <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 id="article-cta-title" className="display-md max-w-2xl">
            Seuran tarina jatkuu – tule mukaan kirjoittamaan sitä.
          </h2>
          <CtaLink to="/jasenyys" location="history_article">
            Liity jäseneksi
          </CtaLink>
        </div>
      </section>
    </>
  )
}

/** Route id → page component for every history article. */
export const historyArticlePages: Record<string, ComponentType> = Object.fromEntries(
  HISTORY_ARTICLES.map((a) => [articleRouteId(a.slug), () => <ArticlePage article={a} />]),
)
