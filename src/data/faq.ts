/**
 * Membership questions – every answer is based on the association's published terms
 * (pieksamaenkuvataideseura.fi: Jäsenyys, Kannattajajäsenyys, Näyttelytoiminta; checked 4.12.2026).
 * Pure data: also used by the route registry for FAQPage structured data.
 */
export const MEMBERSHIP_FAQ: readonly { question: string; answer: string }[] = [
  {
    question: 'Pitääkö minun olla ammattitaiteilija, jotta voin liittyä?',
    answer:
      'Ei tarvitse. Kannattajajäseneksi voi liittyä kuka tahansa kuvataiteesta kiinnostunut. Taiteilijajäsenyyttä voivat hakea taiteilijan ammattikoulutuksen saaneet sekä taiteenharrastajat, joiden töitä on ollut yhteensä kahdessa jurytetyssä näyttelyssä. Hakea voi myös taiteellisesti ansioitunut, alan liittoon kuuluva tai muuten aktiivisesti taidetta tekevä.',
  },
  {
    question: 'Miten haen taiteilijajäseneksi?',
    answer:
      'Lähetä hakemus seuran hallitukselle sähköpostilla tai kirjeellä. Kerro hakemuksessa taiteellisesta taustastasi, esimerkiksi koulutuksesta ja näyttelyistä, joissa töitäsi on ollut. Jäsenmaksu on 35 euroa vuodessa.',
  },
  {
    question: 'Miten liityn kannattajajäseneksi?',
    answer:
      'Kannattajajäseneksi liitytään maksamalla kannattajajäsenmaksu 26 euroa seuran tilille FI02 5340 0020 1784 46 viitteellä 2215. Yrityksille kannattajajäsenmaksu on 100 euroa.',
  },
  {
    question: 'Velvoittaako kannattajajäsenyys osallistumaan toimintaan?',
    answer:
      'Ei velvoita. Kannattajajäsenyys ei edellytä aktiivista osallistumista, mutta saat jäsentiedotteet näyttelyistä, työpajoista ja retkistä ja voit osallistua esimerkiksi seuran kesänäyttelyyn.',
  },
  {
    question: 'Voinko osallistua vuosinäyttelyyn, vaikka en ole jäsen?',
    answer:
      'Voit. Vuosinäyttelyyn voivat tarjota teoksia kaikki näyttelyyn osallistumisesta kiinnostuneet taiteen tekijät, ja teokset valitaan jurytyksellä. Ilmoittautumismaksu on jäsenille 15 euroa ja muille 20 euroa. Kesänäyttely on avoin seuran jäsenille ja kannattajajäsenille ilman jurytystä.',
  },
  {
    question: 'Mitä hyötyä jäsenyydestä on näyttelyitä järjestävälle taiteilijalle?',
    answer:
      'Taiteilijajäsenen vuokra Galleria Veturitorissa on 100 euroa kahdelta kuukaudelta (muille 150 euroa), ja pääkirjaston Kuukauden taiteilija -vuorot ovat taiteilija- ja kannattajajäsenille maksuttomia. Jäsenet osallistuvat vuosinäyttelyyn edullisemmin ja kesänäyttelyyn maksutta.',
  },
]
