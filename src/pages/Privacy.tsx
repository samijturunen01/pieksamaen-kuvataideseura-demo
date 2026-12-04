import { ColorBar } from '../components/ui'
import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { forms } from '../forms'

const allForms = Object.values(forms)
/** Plain names of the collected data (the form's first label is a question). */
const FIELD_NAMES = ['aihe', 'jäsenlaji', 'näyttelypaikka', 'toivottu ajankohta', 'nimi', 'sähköpostiosoite', 'puhelinnumero', 'viesti'] as const

export default function Privacy() {
  const notice = usePrivacyNotice(allForms, FIELD_NAMES)
  return (
    <>
      <section className="border-b border-line bg-wash">
        <div className="wrap pb-14 pt-12 md:pb-16 md:pt-16">
          <p className="eyebrow">Tietosuoja</p>
          <h1 className="mt-4 text-[clamp(2.4rem,1.5rem+3.6vw,4.2rem)] font-[650] leading-[1.02] tracking-[-0.025em]">{notice.title}</h1>
        </div>
      </section>
      <ColorBar />
      <section className="py-16 md:py-20">
        <div className="wrap">
          <PrivacyNotice
            forms={allForms}
            fieldNames={FIELD_NAMES}
            className="max-w-3xl space-y-5 text-lg [overflow-wrap:anywhere] [&_section_p]:mt-2 [&_section_ul]:mt-3"
            headingClassName="mt-12 font-display text-2xl font-semibold"
            listClassName="apex-list space-y-2"
            linkClassName="link"
          />
        </div>
      </section>
    </>
  )
}
