/**
 * The association's rules as a PDF (npm run rules:pdf):
 * source-assets/original/documents/seuran-saannot.txt → public/files/pieksamaen-kuvataideseura-saannot.pdf
 *
 * The text is the rules exactly as the association published them (in force from 1.1.2018) – this
 * script only lays it out: A4 portrait, the association's logo, Outfit headings and Bitter body
 * text (the site's fonts), page numbers in the footer. Do not edit the wording here; change the
 * source text only when the association's rules change.
 *
 * Source text format: first line = document title; "N. Heading" lines start sections; blank lines
 * separate paragraphs; single line breaks inside a paragraph are kept (numbered lists "1) …").
 *
 * Runs only on the developer machine (Playwright's Chromium); never part of the website build.
 */
/* global document -- used only inside page.evaluate() in Chromium */
import { readFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './lib/is-main.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(root, 'source-assets/original/documents/seuran-saannot.txt')
const OUT = path.join(root, 'public/files/pieksamaen-kuvataideseura-saannot.pdf')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const font = (pkg, file) => readFileSync(path.join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).toString('base64')

/** Text → { title, sections: [{ heading, paragraphs: string[][] }] } */
export function parseRules(text) {
  const blocks = text.replace(/\r/g, '').trim().split(/\n{2,}/)
  const title = blocks.shift().trim()
  const sections = []
  for (const block of blocks) {
    const m = block.match(/^(\d+)\.\s*(\S[^\n]*)$/)
    if (m) sections.push({ heading: `${m[1]}. ${m[2].trim()}`, paragraphs: [] })
    else {
      if (!sections.length) sections.push({ heading: '', paragraphs: [] })
      sections.at(-1).paragraphs.push(block.split('\n').map((l) => l.trim()))
    }
  }
  return { title, sections }
}

export function rulesHtml({ title, sections }) {
  const logo = readFileSync(path.join(root, 'public/logo.svg'), 'utf8')
  // "PIEKSÄMÄEN KUVATAIDESEURA RY:N SÄÄNNÖT 1.1.2018 alkaen" → heading + validity line
  const [, name, valid] = title.match(/^(.*?SÄÄNNÖT)\s*(.*)$/) ?? [null, title, '']
  return `<!doctype html><html lang="fi"><head><meta charset="utf-8"><title>Pieksämäen Kuvataideseura ry – säännöt</title><style>
@font-face { font-family: Outfit; src: url(data:font/woff2;base64,${font('outfit', 'outfit-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: Bitter; src: url(data:font/woff2;base64,${font('bitter', 'bitter-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 900; }
@page { size: A4; margin: 22mm 22mm 20mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: Bitter, Georgia, serif; font-size: 10.5pt; line-height: 1.5; color: #2A1A10; }
header { display: flex; justify-content: space-between; align-items: flex-end; padding-bottom: 7mm; border-bottom: 1.2pt solid #2A1A10; }
header svg { width: 62mm; height: auto; }
.bar { display: flex; height: 2.2mm; margin-top: 1.2mm; }
.bar span { flex: 1; } .bar span:nth-child(1){background:#F6A957} .bar span:nth-child(2){background:#EF7E3A} .bar span:nth-child(3){background:#EC6502} .bar span:nth-child(4){background:#EF7B00}
h1 { font-family: Outfit, Arial, sans-serif; font-weight: 650; font-size: 21pt; line-height: 1.1; letter-spacing: -0.01em; margin: 10mm 0 2mm; }
.valid { font-family: Outfit, Arial, sans-serif; font-weight: 500; font-size: 11pt; color: #A64300; margin: 0 0 8mm; }
h2 { font-family: Outfit, Arial, sans-serif; font-weight: 600; font-size: 12pt; margin: 6mm 0 2mm; break-after: avoid; }
p { margin: 0 0 2.6mm; orphans: 3; widows: 3; }
section { break-inside: auto; }
</style></head><body>
<header><div>${logo}</div></header>
<div class="bar"><span></span><span></span><span></span><span></span></div>
<h1>${esc(name.replace('PIEKSÄMÄEN KUVATAIDESEURA RY:N SÄÄNNÖT', 'Pieksämäen Kuvataideseura ry:n säännöt'))}</h1>
${valid ? `<p class="valid">Voimassa ${esc(valid.replace(/\s*alkaen$/, ''))} alkaen</p>` : ''}
${sections
  .map(
    (s) => `<section>${s.heading ? `<h2>${esc(s.heading)}</h2>` : ''}${s.paragraphs.map((lines) => `<p>${lines.map(esc).join('<br>')}</p>`).join('')}</section>`,
  )
  .join('\n')}
</body></html>`
}

async function main() {
  const { chromium } = await import('@playwright/test')
  const rules = parseRules(readFileSync(SRC, 'utf8'))
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    await page.setContent(rulesHtml(rules), { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    mkdirSync(path.dirname(OUT), { recursive: true })
    await page.pdf({
      path: OUT,
      format: 'A4',
      preferCSSPageSize: true,
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate:
        '<div style="width:100%;font-family:Arial,sans-serif;font-size:8pt;color:#555553;padding:0 22mm;display:flex;justify-content:space-between"><span>Pieksämäen Kuvataideseura ry – säännöt</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
    })
    console.log(`${path.relative(root, OUT)}: ${rules.sections.length} sections`)
  } finally {
    await browser.close()
  }
}

if (isMain(import.meta.url)) await main()
