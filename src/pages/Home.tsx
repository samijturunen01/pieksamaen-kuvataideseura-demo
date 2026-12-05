import { ArrowRight, Mail, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { GlyphA } from '../components/Glyph'
import { MembershipOptions } from '../components/MembershipOptions'
import { NowShowing } from '../components/NowShowing'
import { ColorBar, CtaLink, SectionHead } from '../components/ui'
import { EmailLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { endIntro, hasIntro } from '../core/intro'
import { asset } from '../core/runtime'
import { CONTACT, FACTS, MEMBER_VOICES, VENUES } from '../data/content'
import { historyPath } from '../data/history/articles'

const PATHS: { to: string; no: string; title: string; text: string; image: ImageName; alt: string }[] = [
  {
    to: '/nayttelyt',
    no: '01',
    title: 'Tule katsomaan',
    text: 'Näyttelyitä ympäri vuoden: Galleria Veturitori, Galleria Abeli, Kuukauden taiteilija pääkirjastossa sekä vuosi- ja kesänäyttely.',
    image: 'veturitori-nayttely',
    alt: 'Maalauksia ripustettuna Galleria Veturitorin tiiliseinälle Veturitallien parvella.',
  },
  {
    to: '/taiteilijoille',
    no: '02',
    title: 'Pidä oma näyttely',
    text: 'Näyttelyvuoroja kolmessa tilassa, jurytetty vuosinäyttely kaikille avoin ja työpisteitä seuran työhuoneelta.',
    image: 'abeli',
    alt: 'Maisemamaalauksia Galleria Abelin käytävän seinällä.',
  },
  {
    to: '/kurssit',
    no: '03',
    title: 'Opi ja kokeile',
    text: 'Maalaus-, piirustus-, grafiikka- ja ekoprinttikursseja, kaikille avoin maalauspäivä ja taideretkiä yhdessä.',
    image: 'ekoprintti-kankaat',
    alt: 'Kurssilaiset tutkivat kasveilla kuvioituja kankaita ekoprinttikurssilla Iso-Pappilassa.',
  },
  {
    to: '/jasenyys',
    no: '04',
    title: 'Tue ja kuulu joukkoon',
    text: `Kannattajajäsenyys ${26} € vuodessa: jäsentiedotteet, kesänäyttely ja tukesi paikalliselle kuvataiteelle.`,
    image: 'iso-pappila-konsertti',
    alt: 'Kesänäyttelyn yleisöä harmonikkakonsertissa Iso-Pappilassa veistosten ja maalausten keskellä.',
  },
]

function Hero() {
  // The registration moment ends by itself (CSS); remove html.intro afterwards so nothing replays.
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1700)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="wrap grid gap-10 pb-16 pt-10 md:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-6 lg:pr-6 xl:pr-10">
          <p className="eyebrow">Pieksämäen Kuvataideseura ry · vuodesta 1966</p>
          <h1 id="hero-title" className="display-xl mt-5">
            Taide yhdistää – Pieksämäellä jo 60&nbsp;vuotta
          </h1>
          <p className="lead mt-6 max-w-[36rem] text-graphite">
            Olemme paikkakunnan ammattitaiteilijoiden ja taiteenharrastajien yhdistys. Järjestämme näyttelyitä ympäri vuoden, kursseja ja
            taideretkiä – ja tarjoamme tekijöille näyttely- ja työtilaa. Tule katsomaan, tekemään tai tukemaan.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <CtaLink to="/jasenyys" location="hero">
              Liity jäseneksi
            </CtaLink>
            <CtaLink to="/nayttelyt" variant="secondary" location="hero">
              Katso, mitä on esillä
            </CtaLink>
          </div>
          <dl className="mt-12 grid max-w-[34rem] grid-cols-3 gap-4 border-t border-line pt-6">
            <div className="flex flex-col">
              <dt className="text-sm text-graphite">jäsentä</dt>
              <dd className="order-first font-display text-3xl font-semibold md:text-4xl">{FACTS.members}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-sm text-graphite">perustettu</dt>
              <dd className="order-first font-display text-3xl font-semibold md:text-4xl">1966</dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-sm text-graphite">vuosinäyttely</dt>
              <dd className="order-first font-display text-3xl font-semibold md:text-4xl">60.</dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden bg-wash lg:aspect-[5/6] lg:h-full lg:max-h-[42rem]">
            <ResponsiveImage
              name="hero"
              priority
              fill
              sizes="(min-width: 1312px) 640px, (min-width: 1024px) 48vw, calc(100vw - 2 * var(--page-pad))"
              alt="Kurssilaiset kokoontuneina pöydän ääreen katsomaan kasvivärein kuvioituja kankaita Pieksämäen Kuvataideseuran ekoprinttikurssilla Iso-Pappilassa elokuussa 2026."
              imgClassName="h-full w-full object-cover object-[45%_22%]"
            />
          </div>
          <GlyphA register blend className="pointer-events-none absolute -bottom-6 -left-3 w-[30%] max-w-[11rem] md:-left-8 lg:-bottom-10 lg:-left-16 lg:w-[34%] lg:max-w-[15rem]" />
          <p className="mt-3 text-right font-display text-xs text-graphite">Ekoprinttikurssi Iso-Pappilassa, elokuu 2026</p>
        </div>
      </div>
    </section>
  )
}

function Paths() {
  const [active, setActive] = useState(0)
  return (
    <section aria-labelledby="paths-title" className="bg-wash py-20 md:py-28">
      <div className="wrap">
        <SectionHead eyebrow="Mitä seura tekee" title="Neljä tapaa olla mukana" id="paths-title">
          Seura on yhtä aikaa näyttelyiden järjestäjä, tekijöiden tukiverkko ja pieksämäkeläisten yhteinen paikka taiteelle.
        </SectionHead>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <ol className="border-t-2 border-ink">
            {PATHS.map((p, i) => (
              <li key={p.to} className="border-b border-line">
                <Link
                  to={p.to}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[3.25rem_1fr_auto] items-start gap-4 py-7 md:grid-cols-[4.5rem_1fr_auto] md:py-8"
                >
                  <span aria-hidden="true" className={`font-display text-2xl font-semibold tabular-nums transition-colors md:text-3xl ${active === i ? 'text-rust' : 'text-graphite'}`}>
                    {p.no}
                  </span>
                  <span>
                    <span className="block font-display text-2xl font-semibold md:text-[2rem]">{p.title}</span>
                    <span className="mt-2 block max-w-xl text-graphite">{p.text}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="mt-1.5 size-6 transition-transform duration-300 group-hover:translate-x-1.5 md:size-7" />
                </Link>
              </li>
            ))}
          </ol>
          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <div className="frame frame-tl relative aspect-[4/5] overflow-hidden bg-paper">
                {PATHS.map((p, i) => (
                  <ResponsiveImage
                    key={p.image}
                    name={p.image}
                    fill
                    sizes="(min-width: 1312px) 540px, 40vw"
                    alt={active === i ? p.alt : ''}
                    className={`transition-opacity duration-500 ${active === i ? 'opacity-100' : 'opacity-0'}`}
                    imgClassName="h-full w-full object-cover"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Jubilee() {
  return (
    <section aria-labelledby="jubilee-title" className="on-night relative overflow-hidden bg-night text-paper">
      <div className="wrap relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div data-reveal>
          <p className="eyebrow">Juhlavuosi 2026</p>
          <h2 id="jubilee-title" className="mt-4 font-display">
            <span
              className="block bg-apricot bg-cover bg-center bg-clip-text font-body text-[clamp(6rem,3rem+12vw,13rem)] font-extrabold leading-[0.82] text-transparent"
              style={{ backgroundImage: `url(${asset('images/tekstuuri-2-1280.webp')})` }}
            >
              60
            </span>
            <span className="display-lg mt-3 block">vuotta yhdessä</span>
          </h2>
        </div>
        <div data-reveal className="space-y-6 text-lg text-dim">
          <p>
            Pieksämäen Kuvataideseura perustettiin {FACTS.founded} ja rekisteröitiin {FACTS.registered}. Juhlavuoden teema on{' '}
            <strong className="font-display font-semibold text-paper">Yhdessä</strong> – ja niin syntyi myös 60. vuosinäyttely
            kulttuurikeskus Poleeniin.
          </p>
          <ul className="space-y-4 border-l-2 border-apricot/50 pl-6">
            <li>
              <strong className="font-display text-paper">60. vuosinäyttely 20.11.2026–9.1.2027</strong> – kuraattorina kulttuuritoimittaja ja
              kuvataidekriitikko Hannele Tikkinen.
            </li>
            <li>
              <strong className="font-display text-paper">Stipendiaatti Tarja Vatanen</strong> – hänen yksityisnäyttelynsä nähdään Galleria
              Veturitorissa marras–joulukuussa 2027.
            </li>
            <li>
              <strong className="font-display text-paper">Verkkohistoriikki</strong> – jäsenten muistoja, kuvia ja vaiheita kuudelta
              vuosikymmeneltä, Suomen Kulttuurirahaston Etelä-Savon rahaston tuella.
            </li>
          </ul>
          <div className="flex flex-wrap gap-4 pt-2">
            <CtaLink to="/nayttelyt" location="jubilee">
              Vuosinäyttely Poleenissa
            </CtaLink>
            <CtaLink to="/seura" variant="secondary" location="jubilee">
              Seuran tarina
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  )
}

function Voices() {
  return (
    <section aria-labelledby="voices-title" className="bg-wash py-20 md:py-28">
      <div className="wrap">
        <SectionHead eyebrow="Jäsenten sanoin" title="Miltä mukana oleminen tuntuu" id="voices-title">
          Poimintoja seuran verkkohistoriikkiin kirjoitetuista jäsenten muistoista, sanatarkasti.
        </SectionHead>
        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-12">
          {MEMBER_VOICES.map((v, i) => (
            <figure key={v.name} data-reveal className={`relative border-t-2 border-ink pt-8 ${i === 1 ? 'md:mt-16' : ''}`}>
              <span aria-hidden="true" className="absolute -top-1 left-0 font-display text-[5rem] leading-none text-apricot">
                ”
              </span>
              <blockquote className="pl-12 font-display text-[1.45rem] font-medium leading-snug md:text-[1.7rem]">{v.quote}</blockquote>
              <figcaption className="mt-5 pl-12 text-graphite">
                <span className="font-display font-semibold text-ink">{v.name}</span>, {v.role}.{' '}
                <Link to={historyPath(v.article)} className="link text-sm">
                  Lue koko kirjoitus
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Places() {
  const list = [VENUES.veturitori, VENUES.abeli, VENUES.kirjasto, VENUES.poleeni, VENUES['iso-pappila']]
  return (
    <section aria-labelledby="places-title" className="border-t border-line py-20 md:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead eyebrow="Näyttelypaikat" title="Taidetta keskellä kaupunkia" id="places-title">
          Veturitallit, Abeli, pääkirjasto ja kulttuurikeskus Poleeni ovat lähellä toisiaan – kesäisin taide muuttaa Iso-Pappilaan.
        </SectionHead>
        <div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {list.map((v) => (
              <li key={v.id} className="border-b border-line py-4">
                <p className="font-display text-lg font-semibold">{v.name}</p>
                <p className="text-graphite">
                  {v.street}, {v.postalCode} {v.city}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link to="/yhteystiedot" className="link font-display font-medium">
              Kaikki osoitteet kartalla ja reittiohjeet
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section aria-labelledby="closing-title" className="bg-paper pb-24 pt-4">
      <div className="wrap">
        <div className="relative overflow-hidden bg-coral px-6 py-14 text-ink md:px-14 md:py-20">
          <div className="pointer-events-none absolute inset-0 opacity-60 mix-blend-multiply" aria-hidden="true">
            <ResponsiveImage name="tekstuuri-2" fill alt="" sizes="(min-width: 1312px) 1232px, 100vw" imgClassName="h-full w-full object-cover" />
          </div>
          <GlyphA className="pointer-events-none absolute -right-6 bottom-[-12%] hidden w-[13rem] opacity-90 md:block lg:right-10" />
          <div className="relative max-w-2xl">
            <h2 id="closing-title" className="display-lg">
              Taide kuuluu kaikille. Tule mukaan.
            </h2>
            <p className="lead mt-5">
              Liity kannattajajäseneksi 26 eurolla tai hae taiteilijajäseneksi. Kysy myös näyttelyvuoroja, työpisteitä ja tulevia kursseja –
              vastaamme mielellämme.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/jasenyys" className="btn bg-ink text-paper shadow-[5px_5px_0_var(--color-paper)] hover:-translate-x-0.5 hover:-translate-y-0.5">
                Liity jäseneksi <ArrowRight aria-hidden="true" className="arrow size-[1.1em]" />
              </Link>
              <PhoneLink phone={CONTACT.phone} location="home_closing" className="btn shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-ink hover:text-paper">
                <Phone aria-hidden="true" className="size-4" /> {CONTACT.phone}
              </PhoneLink>
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-x-2 font-display text-sm">
              Puhelin {CONTACT.phoneHours} ·
              <EmailLink email={CONTACT.email} location="home_closing" className="inline-flex min-h-11 items-center gap-1.5 underline underline-offset-4">
                <Mail aria-hidden="true" className="size-4" />
                {CONTACT.email}
              </EmailLink>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <ColorBar />
      <section aria-labelledby="now-title" className="py-20 md:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Nyt esillä" title="Näyttelyt juuri nyt" id="now-title">
              Seuran koordinoimat näyttelyt ovat avoinna tilojen aukioloaikoina.
            </SectionHead>
            <CtaLink to="/nayttelyt" variant="secondary" location="home_now">
              Koko näyttelyohjelma
            </CtaLink>
          </div>
          <div className="mt-12">
            <NowShowing />
          </div>
        </div>
      </section>
      <Paths />
      <Jubilee />
      <section aria-labelledby="join-title" className="py-20 md:py-28">
        <div className="wrap">
          <SectionHead eyebrow="Jäsenyys" title="Valitse, miten haluat olla mukana" id="join-title">
            Jäsenmaksut pidetään pieninä, jotta mukaan pääsee jokainen kuvataiteesta kiinnostunut.
          </SectionHead>
          <div className="mt-12">
            <MembershipOptions location="home_membership" />
          </div>
        </div>
      </section>
      <Voices />
      <Places />
      <Closing />
    </>
  )
}
