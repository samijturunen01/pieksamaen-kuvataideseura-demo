/**
 * The association's online history (verkkohistoriikki), migrated from its old website on 5.12.2026.
 * Source URLs and editorial notes: docs/CONTENT_SOURCES.md. Article bodies live in ./bodies/<slug>.json
 * and load only on their own page (src/pages/HistoryArticle.tsx). Edit the texts here, not on the old site.
 */

export interface HistoryArticle {
  slug: string
  title: string
  author: string | null
  /** Card text and meta description. */
  excerpt: string
  /** Image pipeline name (images.config.mjs → historia-*). */
  cover: string | null
  /** The cover is one of the association's orange watercolour textures (decorative). */
  texture: boolean
  kind: 'muisto' | 'essee'
}

/** URL of an article page. */
export const historyPath = (slug: string) => `/seura/historia/${slug}`

/** Route id of an article (src/routes.ts, src/app/pages.ts). */
export const articleRouteId = (slug: string) => `history-${slug}`

/** Image pipeline name of an article's card and header band: its cover, or the brand texture. */
export const coverOf = (a: HistoryArticle): string => a.cover ?? 'tekstuuri-2'

export const HISTORY_ARTICLES: readonly HistoryArticle[] = [
  {
    slug: 'kun-muistot-muuttuvat-yhteiseksi-perinnoksi',
    title: 'Kun muistot muuttuvat yhteiseksi perinnöksi – miksi kuvataideseuran historian digitointi on tärkeää?',
    author: 'Henna Tarkiainen',
    excerpt: 'Kuusikymmentä vuotta on pitkä matka. Se on täynnä värejä, siveltimen jälkiä, näyttelyitä, kursseja, yhteisiä keskusteluja ja kohtaamisia. Se on myös…',
    cover: null,
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'iloinen-syystervehdys-maijalle',
    title: 'Iloinen syystervehdys Maijalle',
    author: null,
    excerpt: 'Pieksämäen kuvataideseuran 60-vuotisjuhlavuoden tapahtumat käynnistyivät kodikkaasti kahvitellen vierailulla pitkäaikaisen jäsenemme Maija Wahlmanin…',
    cover: 'historia-iloinen-syystervehdys-maijalle-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'lasten-ja-nuorten-kuvataideopetus',
    title: 'Pieksämäen kuvataideseura lasten ja nuorten kuvataideopetuksen kehittäjänä',
    author: 'Riitta Huttunen',
    excerpt: 'Pieksämäen kuvataideseuran toimintaan on alusta lähtien kuulunut lasten ja nuorten taidekasvatuksen edistäminen. Yhdistys ei ole ainoastaan järjestänyt…',
    cover: 'historia-lasten-ja-nuorten-kuvataideopetus-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'marja-riitta-mustosen-muistoja',
    title: 'Marja-Riitta Mustosen muistoja',
    author: 'Marja-Riitta Mustonen',
    excerpt: '1960-luvun alussa olin mukana Pieksämäen Työväenopiston maalauspiirissä. Piirsin hiilillä asetelmaa jolloin jyväskyläläinen opettaja Manu Forsblom…',
    cover: 'historia-marja-riitta-mustosen-muistoja-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'kaarina-karjalaisen-ajatuksia-1982-1995',
    title: 'Kaarina Karjalaisen ajatuksia Pieksämäen ajalta kuvataideseuran jäsenenä 1982–1995',
    author: 'Kaarina Karjalainen',
    excerpt: 'Vuonna 1982 muutimme Pieksämäelle. Olimme asuneet Pohjois-Karjalassa kymmenisen vuotta, mutta nyt miestäni odotti uusi työpaikka Pieksämäellä. Olin…',
    cover: 'historia-kaarina-karjalaisen-ajatuksia-1982-1995-1',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: '30-vuotisjuhlavuosi-1996',
    title: '30-vuotisjuhlavuosi Poleenissa 1996',
    author: null,
    excerpt: 'Vuonna 1996 Pieksämäen kuvataideseura juhli 30-vuotista taivaltaan. Juhlavuoden päätapahtuma oli laaja vuosinäyttely kulttuurikeskus Poleenissa…',
    cover: 'historia-30-vuotisjuhlavuosi-1996-kansi',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'asematunnelin-maalaus',
    title: 'Asematunnelin maalaus',
    author: 'Hannele Haatainen',
    excerpt: 'Pieksämäen vanha asematunneli oli kosteanharmaa, ankea paikka, jonka seinät kuvataideseura sai tehtäväkseen maalata.',
    cover: 'historia-asematunnelin-maalaus-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'nayttelyyn-osallistuminen-on-tyota-ja-juhlaa',
    title: 'Näyttelyyn osallistuminen on työtä ja juhlaa',
    author: 'Marja-Liisa Lintunen',
    excerpt: 'Taideteoksen työstämisen luova prosessi on tutkimista, perehtymistä, kokeilua, yritystä ja erehdystä, oppimista, näkemyksen konkretisointia ja…',
    cover: 'historia-nayttelyyn-osallistuminen-on-tyota-ja-juhlaa-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'ihastuttava-iso-pappila',
    title: 'Ihastuttava Iso-Pappila',
    author: 'Hannele Haatainen',
    excerpt: 'Pieksämäen kuvataideseuran työhuone sijaitsi joitakin vuosia idyllisessä, vuonna 1804 valmistuneessa Iso-Pappilassa ihanan villiintyneen puutarhan…',
    cover: 'historia-ihastuttava-iso-pappila-1',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'iso-pappila-kuuluu-meille-kaikille',
    title: 'Iso-Pappila kuuluu meille kaikille – kuinka Pieksämäen Kuvataideseura ryhtyi pelastamaan kulttuuriperintöä',
    author: 'Henna Tarkiainen',
    excerpt: 'Jokaisella kaupungilla on paikkoja, jotka ovat paljon enemmän kuin rakennuksia. Ne kantavat mukanaan muistoja, tarinoita ja yhteisöllisyyttä…',
    cover: 'historia-iso-pappila-kuuluu-meille-kaikille-1',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'ajatus-taiteilijaresidenssista',
    title: 'Ajatus taiteilijaresidenssistä syntyi jo vuosikymmeniä sitten',
    author: 'Riitta Huttunen',
    excerpt: '1990-luvun lopulla Pieksämäen kuvataideseurassa pohdittiin uusia mahdollisuuksia kehittää paikkakunnan kuvataide-elämää. Seura teki tuolloin…',
    cover: 'historia-ajatus-taiteilijaresidenssista-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'mirja-karjalaisen-muisto',
    title: 'Mirja Karjalaisen muisto',
    author: 'Mirja Karjalainen',
    excerpt: 'Muutettuani Pieksämäelle vuonna 2006 liityin Pikesämäen kuvataideseuraan. Olen ollut kuvataiteen harrastaja. Pieksämäellä yhdeksi tavoitteekseni…',
    cover: 'historia-mirja-karjalaisen-muisto-1',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'kuin-auringonkukka-varjosta-valoon',
    title: 'Kuin auringonkukka varjosta valoon on kulkenut minun tieni maalaamisessa',
    author: 'Pirjo Heikkinen',
    excerpt: 'Pirjo Heikkisen maalauksia: auringonkukkia, kukka-akvarelli ja talvinen auringonlasku. Osa seuran 60-vuotisjuhlavuoden verkkohistoriikkia.',
    cover: 'historia-kuin-auringonkukka-varjosta-valoon-1',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'vierailu-heimo-karttusen-luona',
    title: 'Vierailu Heimo Karttusen luona',
    author: 'Hannele Haatainen',
    excerpt: 'Taiteen grand old man Heimo Karttunen piti taide- ja kehysliikettään kauniissa vanhassa talossa Toikantien varrella Pieksäjärven rannalla.',
    cover: 'historia-vierailu-heimo-karttusen-luona-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'topin-gallerian-talkoissa',
    title: 'Topin Gallerian talkoissa',
    author: 'Tuula Lehikoinen',
    excerpt: 'Pieksämäen Kuvataideseuran taidelainaamotoiminta alkoi vuonna 1995 yhteistyössä kaupunginkirjaston kanssa. Toiminnan oltua välillä katkolla se…',
    cover: 'historia-topin-gallerian-talkoissa-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'onnea-60-v-raija-vauhkonen',
    title: 'Onnea 60 v. Pieksämäen Kuvataideseura',
    author: 'Raija Vauhkonen',
    excerpt: 'Minäkin olen saanut olla pienenä väriläiskänä sen historiassa 3/2008–2/2009 työskennellessäni Taidelainaamo ja taidegallerian hoitajana Topin…',
    cover: 'historia-onnea-60-v-raija-vauhkonen-1',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'nuorten-taiteilijoiden-triennaali',
    title: 'Pieksämäeltä lähtöisin olevien nuorten taiteilijoiden triennaalin synty ja toteutus',
    author: 'Riitta Huttunen',
    excerpt: 'Pieksämäen kuvataideseura on historiansa aikana tehnyt useita aloitteita paikallisen kuvataide-elämän kehittämiseksi. Seura on nähnyt tehtäväkseen…',
    cover: 'historia-nuorten-taiteilijoiden-triennaali-kansi',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'onnea-60-vuotta-hinni',
    title: 'Onnea Pieksämäen kuvataideseura 60 vuotta!',
    author: 'Hinni Huttunen',
    excerpt: 'Lämpimät onnittelut 60-vuotiaalle Pieksämäen kuvataideseuralle! Tässä blogijulkaisussa muistelen osallistumistani seuran toimintaan.',
    cover: 'historia-onnea-60-vuotta-hinni-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'suuntavaisto-ei-kadonnut-lopullisesti',
    title: 'Suuntavaisto ei kadonnut lopullisesti',
    author: 'Jari Asikainen',
    excerpt: 'Pakko on usein hyvä konsultti. Minut sysättiin pakolla kuvataiteen pariin alkuvuodesta 1996, kun Sisälähetysseuran opisto järjesti työttömille…',
    cover: 'historia-suuntavaisto-ei-kadonnut-lopullisesti-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'lapsuusmuisto-taiteilijaperheesta',
    title: 'Muutama lapsuusmuisto taiteilijaperheestä',
    author: 'Mikko Nissinen',
    excerpt: 'Isäni oli taiteilija. Toki hän oli myös säntillinen virkamies, joka palveli VR:llä yli 40 vuotta. Pieksämäen asemalla hän työskenteli jo talvisodan…',
    cover: 'historia-lapsuusmuisto-taiteilijaperheesta-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'taide-elamyksia-faaborgissa',
    title: 'Taide-elämyksiä Faaborgissa',
    author: 'Sisko Ojala ja Margaretha Zidani',
    excerpt: 'Kaksikymmentä vuotta sitten ystävyyskaupunkitoiminta oli voimissaan. Samoin yhteistyö PohjolaNorden-yhdistyksen jäsenmaiden välillä. Kuvataideseuran…',
    cover: 'historia-taide-elamyksia-faaborgissa-3',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'taideleiri-porsaskosken-myllylla-1995',
    title: 'Taideleiri Porsaskosken myllyllä kesällä 1995',
    author: 'Sisko Ojala',
    excerpt: 'Taiteilijoita on vastassa ystävällinen ja joustava omistajapariskunta Leena ja Erkki Markkanen. He joustavat todella aikojen ja paikkojen suhteen.',
    cover: 'historia-taideleiri-porsaskosken-myllylla-1995-1',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'tapahtumia-2013-2016',
    title: 'Erilaisia tapahtumia 2013–2016',
    author: 'Heli Laitinen',
    excerpt: '– Mirjam Tyrväisen näyttely, Kanttila Naarajärvi 3.4.2014 – Savon Solmu messut 24.10. – 23.11. – Triennaali 14.12.2014 – Pop up myyntinäyttely',
    cover: 'historia-tapahtumia-2013-2016-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'muistoja-puheenjohtajakaudelta',
    title: 'Muistoja puheenjohtajakaudelta',
    author: 'Lotta Salminen',
    excerpt: 'Olin Pieksämäen Kuvataideseuran puheenjohtajana vuosina 2021-2024. Minulla oli kokemusta ennestään jo yhdistystoiminnasta ja sen hallinnosta…',
    cover: 'historia-muistoja-puheenjohtajakaudelta-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'kuvataideseura-oven-avaajana',
    title: 'Pieksämäen kuvataideseura oven avaajana',
    author: 'Kirsti Pekkinen',
    excerpt: 'Nyt kun katson taaksepäin omaa historiaani, käsillä tekeminen on ravinnut minua lapsesta asti.',
    cover: 'historia-kuvataideseura-oven-avaajana-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'ekoprinttikurssi-2026',
    title: 'Kasvien värit ja muodot siirtyivät kankaalle ekoprinttikurssilla',
    author: 'Riitta Huttunen',
    excerpt: 'Keltaista, pinkkiä, turkoosia, siniharmaata ja purppuraa. Kasvien väriaineista syntyi viikonlopun aikana sekä voimakkaita että hienovaraisia sävyjä…',
    cover: 'historia-ekoprinttikurssi-2026-kansi',
    texture: false,
    kind: 'muisto',
  },
  {
    slug: 'paluu-maalaamisen-pariin',
    title: 'Kuvataideseuran jäsenyys, paluu maalaamisen pariin',
    author: 'Raili Saloviin',
    excerpt: 'Muuttaessani n. kolme vuotta sitten Pieksämäelle en tiennyt harrastus- tms. mahdollisuuksista paikkakunnalla. Muuttokuormassa siirtyi mukanani…',
    cover: 'historia-paluu-maalaamisen-pariin-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'taide-antaa-uusia-ystavia',
    title: 'Taide antaa uusia ystäviä',
    author: 'Terttu Kivimäki',
    excerpt: 'Sanotaan, että taide yhdistää. Se kuulostaa fraasilta, mutta otollisena hetkenä se on todella totta ja toimii siten.',
    cover: 'historia-taide-antaa-uusia-ystavia-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'katse-tulevaisuuteen',
    title: 'Katse tulevaisuuteen',
    author: 'Riitta Huttunen',
    excerpt: 'Kuudenkymmenen vuoden historia antaa hyvän lähtökohdan katsoa myös eteenpäin. Seuran tulevaisuutta ei voi eikä pidä määritellä valmiiksi, mutta monet…',
    cover: 'historia-katse-tulevaisuuteen-kansi',
    texture: true,
    kind: 'muisto',
  },
  {
    slug: 'vuosinayttelyt-poleenissa-1990-2006',
    title: 'Pieksämäen Kuvataideseuran vuosinäyttelyt – yhteisen merkityksenannon näyttämöinä',
    author: 'Mervi Riikonen',
    excerpt: 'Mervi Riikonen tarkastelee esseessään Pieksämäen Kuvataideseuran vuosinäyttelyitä Kulttuurikeskus Poleenissa vuosina 1990–2006. Hän avaa…',
    cover: null,
    texture: false,
    kind: 'essee',
  },
]
