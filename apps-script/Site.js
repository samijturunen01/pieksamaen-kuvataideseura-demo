/**
 * Site-specific settings for the contact form backend (Code.js) – Pieksämäen Kuvataideseura ry.
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties. apps-script/site-sync.test.ts fails if these fields drift from the
 * frontend form registered under `formId` in src/forms.ts.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'yhteydenotto',
  name: 'Pieksämäen Kuvataideseura ry',
  senderName: 'Kuvataideseuran verkkosivut',
  subjectPrefix: 'Uusi yhteydenotto kuvataideseuran sivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`). Set the production domain
   * before going live; an empty list would accept any hostname.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email (logo orange). */
  accentColor: '#EC6502',
  fields: [
    {
      key: 'topic',
      label: 'Aihe',
      required: true,
      max: 200,
      options: {
        jasenyys: 'Jäsenyys',
        nayttelytila: 'Näyttelyvuoron varaus',
        tyohuone: 'Työpiste työhuoneelta',
        kurssit: 'Kurssit ja tapahtumat',
        muu: 'Muu asia',
      },
    },
    {
      key: 'membership',
      label: 'Jäsenlaji',
      max: 200,
      options: {
        taiteilijajasen: 'Taiteilijajäsen (35 € / vuosi)',
        kannattajajasen: 'Kannattajajäsen (26 € / vuosi)',
        yritys: 'Yritys kannattajajäsenenä tai mesenaattina (100 € / vuosi)',
      },
    },
    {
      key: 'venue',
      label: 'Näyttelypaikka',
      max: 200,
      options: { abeli: 'Galleria Abeli', kirjasto: 'Kuukauden taiteilija, pääkirjasto', veturitori: 'Galleria Veturitori' },
    },
    { key: 'period', label: 'Toivottu ajankohta', max: 120 },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'email', label: 'Sähköposti', required: true, max: 120, type: 'email' },
    { key: 'phone', label: 'Puhelinnumero', max: 30, type: 'phone' },
    { key: 'message', label: 'Viesti', required: true, min: 10, max: 2000, type: 'long' },
  ],
}
