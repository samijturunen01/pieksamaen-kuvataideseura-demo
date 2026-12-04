/**
 * PROJECT FORM REGISTRY – the one inquiry form of the website (apps-script/Site.js mirrors it).
 * Topics follow the association's real contact reasons: membership, exhibition slots,
 * the studio, courses and anything else. Every field beyond the basics is conditional.
 */
import type { FormSpec } from './core/forms/types'

export const TOPICS = [
  { value: 'jasenyys', label: 'Jäsenyys' },
  { value: 'nayttelytila', label: 'Näyttelyvuoron varaus' },
  { value: 'tyohuone', label: 'Työpiste työhuoneelta' },
  { value: 'kurssit', label: 'Kurssit ja tapahtumat' },
  { value: 'muu', label: 'Muu asia' },
] as const

export type TopicValue = (typeof TOPICS)[number]['value']

export const inquiryForm: FormSpec = {
  id: 'yhteydenotto',
  fields: [
    { name: 'topic', label: 'Mitä asiasi koskee?', type: 'radio', required: true, options: TOPICS },
    {
      name: 'membership',
      label: 'Jäsenlaji',
      type: 'select',
      required: true,
      options: [
        { value: 'taiteilijajasen', label: 'Taiteilijajäsen (35 € / vuosi)' },
        { value: 'kannattajajasen', label: 'Kannattajajäsen (26 € / vuosi)' },
        { value: 'yritys', label: 'Yritys kannattajajäsenenä tai mesenaattina (100 € / vuosi)' },
      ],
      showWhen: (v) => v.topic === 'jasenyys',
    },
    {
      name: 'venue',
      label: 'Näyttelypaikka',
      type: 'select',
      required: true,
      options: [
        { value: 'abeli', label: 'Galleria Abeli' },
        { value: 'kirjasto', label: 'Kuukauden taiteilija, pääkirjasto' },
        { value: 'veturitori', label: 'Galleria Veturitori' },
      ],
      showWhen: (v) => v.topic === 'nayttelytila',
    },
    {
      name: 'period',
      label: 'Toivottu ajankohta',
      type: 'text',
      maxLength: 120,
      showWhen: (v) => v.topic === 'nayttelytila' || v.topic === 'tyohuone',
    },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'email', label: 'Sähköposti', type: 'email', required: true, maxLength: 120, autoComplete: 'email' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', maxLength: 30, autoComplete: 'tel' },
    { name: 'message', label: 'Viesti', type: 'textarea', required: true, minLength: 10, maxLength: 2000 },
  ],
}

export const forms: Record<string, FormSpec> = {
  [inquiryForm.id]: inquiryForm,
}
