import { Mail, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { CtaLink } from '../components/ui'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { EmailLink, PhoneLink } from '../core/media/links'
import { useGsapEffect } from '../core/motion/gsap'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { asset } from '../core/runtime'
import { CONTACT } from '../data/content'
import { Footer } from './Footer'

const LOGO_W = 2225
const LOGO_H = 486

/** Desktop nav: the active item gets the logo's banded underline (three tonal blocks). */
const navClass = ({ isActive }: { isActive: boolean }) =>
  [
    'group relative flex min-h-11 items-center px-2.5 font-display text-[0.97rem] font-medium transition-colors xl:px-3',
    isActive ? 'text-ink' : 'text-graphite hover:text-ink',
  ].join(' ')

const mobileNavClass = ({ isActive }: { isActive: boolean }) =>
  [
    'flex min-h-14 items-center justify-between border-b border-line font-display text-2xl font-semibold',
    isActive ? 'text-rust' : 'text-ink',
  ].join(' ')

/** Reveals [data-reveal] elements as they scroll into view (positions only from IO entries). */
function useReveal(pathname: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const { pathname } = useLocation()
  useReveal(pathname)

  // Parallax drift for elements marked data-drift (decorative only; skipped with reduced motion).
  useGsapEffect(
    ({ gsap }) => {
      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: Number(el.dataset.drift) || 8 },
          { yPercent: -(Number(el.dataset.drift) || 8), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })
    },
    [pathname],
  )

  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <header ref={header} className="sticky top-0 z-40 border-b border-line/80 bg-paper/92 backdrop-blur-md">
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <HomeLink className="-ml-1 flex shrink-0 items-center rounded-sm p-1">
            <img src={asset('logo.svg')} alt="" width={LOGO_W} height={LOGO_H} className="h-[38px] w-auto sm:h-[44px]" />
          </HomeLink>

          <nav aria-label="Päävalikko" data-nav="main" className="hidden lg:block">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={navClass}>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 bottom-1 flex h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-aria-[current=page]:scale-x-100 xl:inset-x-3"
                    >
                      <span className="flex-1 bg-apricot" />
                      <span className="flex-1 bg-ember" />
                      <span className="flex-1 bg-coral" />
                    </span>
                  </NavItemLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <CtaLink to="/jasenyys" location="header" className="hidden min-h-11 px-4 py-2 text-[0.95rem] xl:inline-flex">
              Liity jäseneksi
            </CtaLink>
            <button
              {...menu.buttonProps}
              className="flex min-h-11 items-center gap-2 rounded-sm px-3 font-display font-semibold text-ink ring-1 ring-line hover:ring-ink lg:hidden"
            >
              {menu.open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
              {menu.open ? 'Sulje' : 'Valikko'}
            </button>
          </div>
        </div>

        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="menu-panel max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-paper lg:hidden"
        >
          <div className="wrap pb-10 pt-4">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileNavClass}>
                    {item.label}
                  </NavItemLink>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <CtaLink to="/jasenyys" location="mobile_menu" className="w-full">
                Liity jäseneksi
              </CtaLink>
              <PhoneLink phone={CONTACT.phone} location="mobile_menu" className="btn btn-secondary w-full">
                <Phone aria-hidden="true" className="size-4" /> {CONTACT.phone}
              </PhoneLink>
              <EmailLink email={CONTACT.email} location="mobile_menu" className="flex min-h-11 items-center justify-center gap-2 break-all text-center font-display text-sm text-graphite underline underline-offset-4">
                <Mail aria-hidden="true" className="size-4 shrink-0" /> {CONTACT.email}
              </EmailLink>
              <p className="text-center font-display text-sm text-graphite">Puhelin {CONTACT.phoneHours}</p>
            </div>
          </div>
        </nav>
      </header>

      <Main className="flex-1">
        <Outlet />
      </Main>

      <Footer />
    </div>
  )
}

