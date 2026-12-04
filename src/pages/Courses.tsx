import { PageHero } from '../components/PageHero'
import { ColorBar, CtaLink, SectionHead } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { CONTACT } from '../data/content'

const KINDS = [
  {
    title: 'Kurssit',
    text: 'Ammattitaiteilijoiden opettamia kursseja: öljy- ja akryylimaalausta, akvarellia, piirustusta, grafiikkaa ja ekoprinttiä. Kesän 2025 maalauskurssilla jäsenet saivat jäsenhinnan.',
  },
  {
    title: 'Avoimet taidepäivät',
    text: 'Helene Schjerfbeckin syntymäpäivänä, Suomen kuvataiteen päivänä 10.7., kaikille avoin ja maksuton maalauspäivä Iso-Pappilassa.',
  },
  {
    title: 'Taideretket',
    text: 'Yhteisiä retkiä museoihin ja näyttelyihin, esimerkiksi kesällä 2025 Kuopioon ja Lapinlahdelle Taidekeskus Eemiliin.',
  },
  {
    title: 'Jäsenillat',
    text: 'Rentoja iltoja kahvin äärellä: kuulumisia, ideoita seuran toimintaan ja keskustelua taiteesta ja tekemisestä.',
  },
] as const

const TIMELINE = [
  { date: '28.11.2026', title: 'Syyskokous', text: 'Sääntömääräiset asiat, vuoden 2027 toimintasuunnitelma ja seuran verkkosivut.' },
  { date: '19.11.2026', title: 'Verkkohistoriikin julkistamistilaisuus', text: 'Kulttuurikeskus Poleenissa juhlavuoden kunniaksi.' },
  { date: '15.–16.8.2026', title: 'Ekoprinttikurssi Iso-Pappilassa', text: 'Opettajana tekstiilitaiteilija Ulla Lapiolahti. Mukana 13 osallistujaa Pieksämäeltä ja muualta Suomesta.' },
  { date: '10.7.2026', title: 'Helene Schjerfbeckin päivän maalaustapahtuma', text: 'Kaikille avoin maksuton maalauspäivä Iso-Pappilassa, ohjaajana taidemaalari Hannele Haatainen.' },
  { date: '3.6.2026', title: 'Jäsenilta ja uusi työhuone', text: 'Kahvin ääressä juhlavuoden suunnitelmia – ja tutustuminen seuran uuteen työhuoneeseen.' },
  { date: 'Tammi–toukokuu 2026', title: 'Kansainvälinen kuvataidekoulu nuorille', text: 'Kahdeksan maksutonta opetusviikonloppua 18–29-vuotiaille suomeksi ja englanniksi.' },
  { date: '24.–27.7.2025', title: 'Maalauskurssi', text: 'Kuvataiteilija Samuli Heimosen öljy- ja akryylimaalauskurssi seuran työhuoneella. Hinta 180 €, jäsenille 120 €.' },
  { date: '10.7.2025', title: 'Kesäretki Kuopioon ja Lapinlahdelle', text: 'Ortodoksinen kirkkomuseo RIISA, Taidekeskus Eemil ja Pappilan kivinavetan PoSaKu-näyttely.' },
  { date: '27.–28.7.2024', title: 'Akryylimaalauskurssi', text: 'Opettajana kuvataiteilija (TaM) Samuli Heimonen.' },
] as const

export default function Courses() {
  return (
    <>
      <PageHero
        eyebrow="Kurssit ja tapahtumat"
        title="Opi, kokeile ja lähde mukaan"
        lead={
          <p>
            Seura järjestää kursseja ammattitaiteilijoiden johdolla, kaikille avoimia taidepäiviä, taideretkiä ja jäseniltoja. Osa
            tapahtumista on maksuttomia, ja jäsenet saavat tiedon kursseista jäsentiedotteissa.
          </p>
        }
        image="ekoprintti-tarkastelu"
        alt="Ekoprinttikurssin osallistujat seisovat pöydän ympärillä ja katsovat kasvein kuvioituja kankaita."
        caption="Ekoprinttikurssi Iso-Pappilassa elokuussa 2026"
      >
        <CtaLink to="/yhteystiedot?aihe=kurssit#lomake" location="courses_hero">
          Kysy tulevista kursseista
        </CtaLink>
      </PageHero>

      <section aria-labelledby="kinds-title" className="py-20 md:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Mitä järjestämme" title="Taidetta tehdään yhdessä" id="kinds-title" />
          <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {KINDS.map((k, i) => (
              <li key={k.title} className="grid grid-cols-[0.625rem_1fr] gap-6">
                <span aria-hidden="true" className="stem" style={{ backgroundPositionY: `${i * 0.55}rem` }} />
                <div>
                  <h3 className="font-display text-2xl font-semibold">{k.title}</h3>
                  <p className="mt-2 text-graphite">{k.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="school-title" className="on-night bg-night text-paper">
        <div className="wrap grid gap-12 py-20 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden">
              <ResponsiveImage
                name="kuvataidekoulu-grafiikka"
                fill
                alt="Grafiikan vedostamista telalla ja sinisellä painovärillä."
                sizes="(min-width: 1024px) 24vw, 46vw"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <div className="relative mt-12 aspect-[3/4] overflow-hidden">
              <ResponsiveImage
                name="kuvataidekoulu-maalaus"
                fill
                alt="Nuori osallistuja maalaa vesiväreillä pöydän ääressä."
                sizes="(min-width: 1024px) 24vw, 46vw"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="eyebrow">Kokeilu 2025–2026</p>
            <h2 id="school-title" className="display-lg mt-4">
              Pieksämäen kansainvälinen kuvataidekoulu nuorille
            </h2>
            <div className="mt-6 space-y-4 text-lg text-dim">
              <p>
                Voiko kansainvälinen kuvataidekoulu toimia pienessä kaupungissa? Leader-rahoitteisessa kokeilussa 18–29-vuotiaat nuoret
                saivat keväällä 2026 maksutonta opetusta suomeksi ja englanniksi kahdeksana viikonloppuna: maalausta, piirustusta,
                taidegrafiikkaa, mediataidetta ja taiteen teoriaa.
              </p>
              <p>
                Opettajina toimivat Saku Santeri Heinonen, Jonna Suurhasko, Jukka Silokunnas, Hannele Haatainen ja Riitta Huttunen. Kevät
                päättyi Abeli Art -näyttelyyn ja viiteen taiteilijatapaamiseen. Hanke toteutettiin yhdessä Pieksämäen kaupungin nuorisotoimen,
                Step-koulutuksen ja Abelin kanssa.
              </p>
              <p className="text-paper">Kokeilu päättyi toukokuussa 2026, ja sen kokemukset on koottu seuran sivuille muidenkin vastaavaa toimintaa suunnittelevien hyödyksi.</p>
            </div>
          </div>
        </div>
      </section>

      <ColorBar />

      <section aria-labelledby="timeline-title" className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHead eyebrow="Viime aikoina" title="Näin seura on kokoontunut" id="timeline-title">
              Poimintoja kursseista ja tapahtumista vuosilta 2024–2026.
            </SectionHead>
            <div className="mt-10 hidden lg:block">
              <div className="frame frame-br relative aspect-square">
                <div className="absolute inset-0 overflow-hidden">
                  <ResponsiveImage
                    name="schjerfbeck-paiva"
                    fill
                    alt="Taidemaalari Hannele Haatainen neuvoo osallistujaa Iso-Pappilan kuistilla vesivärien äärellä."
                    sizes="(min-width: 1312px) 460px, 36vw"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 font-display text-xs text-graphite">Hannele Haatainen ohjaa kesällä 2026. Kuva: Saila Korhonen</p>
            </div>
          </div>
          <ol className="relative border-l-2 border-line pl-8">
            {TIMELINE.map((t) => (
              <li key={t.date + t.title} className="relative pb-10 last:pb-0" data-reveal>
                <span aria-hidden="true" className="absolute -left-[2.45rem] top-1.5 size-4 bg-ember" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
                <p className="font-display text-sm font-semibold uppercase tracking-[0.1em] text-rust">{t.date}</p>
                <h3 className="mt-1 font-display text-xl font-semibold md:text-2xl">{t.title}</h3>
                <p className="mt-1 text-graphite">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="next-title" className="bg-wash py-20 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <SectionHead eyebrow="Tulossa" title="Seuraavista kursseista kerrotaan jäsentiedotteissa" id="next-title">
            Vuoden 2027 kurssit ja retket julkaistaan, kun ne vahvistuvat. Kesänäyttely 2027 on jo tiedossa: kulttuurikeskus Poleenin
            Kellariteatteri Moreenissa 21.5.–14.8.2027.
          </SectionHead>
          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-start">
            <CtaLink to="/jasenyys" location="courses_next">
              Liity ja saa jäsentiedotteet
            </CtaLink>
            <ExternalLink href={CONTACT.facebook} className="btn btn-secondary">
              Seuraa Facebookissa
            </ExternalLink>
          </div>
        </div>
      </section>
    </>
  )
}
