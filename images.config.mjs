/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Every photo is the association's own: from pieksamaenkuvataideseura.fi or the association's
 * own Facebook page (docs/ASSET_PROVENANCE.md). No stock photos, no AI images.
 */
import { readdirSync } from 'node:fs'

const W = 'source-assets/original/website'
const F = 'source-assets/original/facebook'
const B = 'source-assets/original/brand'
const H = 'source-assets/original/historia'

/**
 * The online history (src/data/history): every picture of the migrated articles, named
 * historia-<file>. Covers ("-kansi") are mostly the association's watercolour textures shown as
 * card and header bands, so they get wider steps; article pictures are shown at most ~760 px wide.
 */
const historyImages = Object.fromEntries(
  readdirSync(H)
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .map((f) => {
      const base = f.replace(/\.\w+$/, '')
      return [`historia-${base}`, { file: `${H}/${f}`, widths: base.endsWith('-kansi') ? [480, 960, 1600] : [480, 800, 1200] }]
    }),
)

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 80,
  images: {
    // Hero – eco-print course at Iso-Pappila, August 2026
    hero: { file: `${W}/ekoprintti-kurssi-ryhma-2026.jpg`, widths: [480, 720, 960, 1280, 1600], crop: [180, 0, 2380, 1441] },
    'ekoprintti-kankaat': { file: `${W}/ekoprintti-kurssi-kankaat-2026.jpg`, widths: [480, 800, 1200, 1600] },
    'ekoprintti-tarkastelu': { file: `${W}/ekoprintti-kurssi-tarkastelu-2026.jpg`, widths: [480, 800, 1200, 1600] },

    // Exhibition venues
    'veturitori-nayttely': { file: `${F}/veturitori-nayttely-tiiliseina.jpg`, widths: [480, 800, 1200, 1600] },
    'veturitori-halli': { file: `${W}/veturitori-halli.jpg`, widths: [480, 800, 1200, 1600] },
    'veturitori-seinat': { file: `${W}/veturitori-parvi-seinat.jpg`, widths: [480, 800, 1200] },
    'veturitori-portaat': { file: `${F}/veturitori-portaat.jpg`, widths: [400, 640, 960] },
    'veturitori-ilta': { file: `${F}/veturitori-ilta.jpg`, widths: [400, 640, 960] },
    abeli: { file: `${W}/galleria-abeli.jpg`, widths: [480, 800, 1200, 1536] },
    kirjasto: { file: `${W}/kuukauden-taiteilija-paakirjasto.jpg`, widths: [480, 800, 1200, 1600] },
    'kirjasto-2': { file: `${F}/kuukauden-taiteilija-2.jpg`, widths: [400, 640, 960] },
    poleeni: { file: `${W}/poleeni-nayttelysali.jpg`, widths: [480, 800, 1000] },
    'poleeni-veistokset': { file: `${W}/poleeni-nayttelysali-veistokset.jpg`, widths: [480, 800, 1000] },
    'poleeni-2': { file: `${W}/poleeni-nayttelysali-2.jpg`, widths: [480, 800, 1000] },

    // Summer at Iso-Pappila
    'iso-pappila': { file: `${W}/iso-pappila-kuvataidepaiva-2026.jpg`, widths: [480, 800, 1200] },
    'iso-pappila-konsertti': { file: `${W}/iso-pappila-kesanayttely-konsertti-2026.jpg`, widths: [480, 800, 1200] },
    'schjerfbeck-paiva': { file: `${W}/iso-pappila-schjerfbeck-paiva-2026.jpg`, widths: [480, 800, 1200] },

    // Courses and the art school
    'kuvataidekoulu-grafiikka': { file: `${F}/kuvataidekoulu-grafiikka.jpg`, widths: [400, 640, 960, 1440] },
    'kuvataidekoulu-maalaus': { file: `${F}/kuvataidekoulu-maalaus.jpg`, widths: [400, 640, 960, 1440] },
    triennaali: { file: `${W}/triennaali-2023-ryhmakuva.jpg`, widths: [480, 800, 1000] },

    // Brand textures made by the association for its anniversary pages
    'tekstuuri-2': { file: `${B}/oranssi-tekstuuri-2.jpg`, widths: [640, 1280, 1920] },

    ...historyImages,
  },
}
