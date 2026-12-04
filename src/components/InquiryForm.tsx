import { AlertCircle } from 'lucide-react'
import { useLocation } from 'react-router'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec, FormValues } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { useIsClient } from '../core/hooks/useIsClient'
import { PhoneLink } from '../core/media/links'
import { CONTACT, VETURITORI_CONTACT } from '../data/content'
import { inquiryForm, TOPICS } from '../forms'

const HINTS: Record<string, string> = {
  period: 'Esimerkiksi ”syys–lokakuu 2027” tai ”heti, kun vapautuu”.',
  message: 'Taiteilijajäseneksi hakiessa kerro lyhyesti koulutuksestasi ja näyttelyistä, joissa töitäsi on ollut.',
  phone: 'Vapaaehtoinen – jos haluat, että sinulle soitetaan.',
}

function Field({ form, field }: { form: FormController; field: FieldSpec }) {
  const optional = field.required ? null : <span className="font-normal text-graphite"> (vapaaehtoinen)</span>
  const error = <FieldError form={form} name={field.name} className="mt-2 flex items-center gap-1.5 font-display text-sm font-medium text-[#b42318]" />
  const hint = HINTS[field.name] ? <p className="mt-1.5 text-sm text-graphite">{HINTS[field.name]}</p> : null

  if (field.type === 'radio') {
    return (
      <fieldset>
        <legend className="field-label">
          {field.label} <span aria-hidden="true" className="text-rust">*</span>
        </legend>
        <div className="mt-1 grid gap-2 sm:grid-cols-2">
          {field.options?.map((o) => (
            <label key={o.value} className="choice">
              <input {...form.option(field.name, o.value)} />
              {o.label}
            </label>
          ))}
        </div>
        {error}
      </fieldset>
    )
  }
  return (
    <div>
      <label htmlFor={form.ids[field.name]} className="field-label">
        {field.label}
        {field.required ? <span aria-hidden="true" className="text-rust"> *</span> : optional}
      </label>
      {field.type === 'textarea' ? (
        <textarea {...form.input(field.name)} rows={6} className="field-control resize-y" />
      ) : field.type === 'select' ? (
        <select {...form.input(field.name)} className="field-control">
          <option value="">Valitse…</option>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input {...form.input(field.name)} className="field-control" />
      )}
      {hint}
      {error}
    </div>
  )
}

function FormBody({ initial }: { initial: Partial<FormValues> }) {
  const form = useForm(inquiryForm, { initialValues: initial })
  const veturitori = form.values.topic === 'nayttelytila' && form.values.venue === 'veturitori'
  return (
    <form {...form.formProps} className="space-y-7">
      <ErrorSummary
        form={form}
        heading={
          <span className="flex items-center gap-2 font-display font-semibold">
            <AlertCircle aria-hidden="true" className="size-5" /> Tarkista seuraavat kohdat:
          </span>
        }
        className="border-2 border-[#b42318] bg-white p-5 text-[#8a1c12] [&_a]:underline [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5"
      />
      <p className="font-display text-sm text-graphite">
        Tähdellä (<span className="text-rust">*</span>) merkityt kentät ovat pakollisia.
      </p>
      {form.visibleFields.map((field) => (
        <Field key={field.name} form={form} field={field} />
      ))}
      {veturitori && (
        <p className="border-l-4 border-coral bg-wash px-4 py-3 text-sm">
          Galleria Veturitorin varaukset hoitaa {VETURITORI_CONTACT.name}. Voit myös soittaa hänelle suoraan:{' '}
          <PhoneLink phone={VETURITORI_CONTACT.phone} location="form_veturitori" className="link font-display font-medium">
            {VETURITORI_CONTACT.phone}
          </PhoneLink>
          .
        </p>
      )}
      <Honeypot form={form} />
      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button {...form.submitProps} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä viesti'}
        </button>
        <p className="text-sm text-graphite">
          Lomake ei toimi? Soita{' '}
          <PhoneLink phone={CONTACT.phone} location="form_fallback" className="link">
            {CONTACT.phone}
          </PhoneLink>{' '}
          ({CONTACT.phoneHours}).
        </p>
      </div>
      <FormStatusMessage
        form={form}
        className="font-display font-semibold empty:hidden data-[form-status=demo]:border-l-4 data-[form-status=demo]:border-ember data-[form-status=demo]:bg-wash data-[form-status=demo]:px-4 data-[form-status=demo]:py-3 data-[form-status=error]:text-[#b42318]"
      />
    </form>
  )
}

const TOPIC_VALUES: readonly string[] = TOPICS.map((t) => t.value)

/**
 * The inquiry form. A link may preselect the topic (?aihe=jasenyys&laji=…, ?aihe=nayttelytila&tila=…).
 * The query is read only after hydration so the prerendered HTML and the first client render match;
 * the form remounts once with the preselection.
 */
export function InquiryForm() {
  const hydrated = useIsClient()
  const { search } = useLocation()
  const params = new URLSearchParams(hydrated ? search : '')
  const topic = params.get('aihe') ?? ''
  const initial: Partial<FormValues> = {}
  if (TOPIC_VALUES.includes(topic)) {
    initial.topic = topic
    const laji = params.get('laji')
    const tila = params.get('tila')
    if (topic === 'jasenyys' && laji && ['taiteilijajasen', 'kannattajajasen', 'yritys'].includes(laji)) initial.membership = laji
    if (topic === 'nayttelytila' && tila && ['abeli', 'kirjasto', 'veturitori'].includes(tila)) initial.venue = tila
  }
  return <FormBody key={JSON.stringify(initial)} initial={initial} />
}
