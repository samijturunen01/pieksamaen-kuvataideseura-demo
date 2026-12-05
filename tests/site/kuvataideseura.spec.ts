/**
 * Customer-specific tests – Pieksämäen Kuvataideseura ry.
 * Checks the features this website adds on top of the generic starter suite.
 */
import { expect, test } from '@playwright/test'
import { pages, ready, trackErrors, url } from '../starter/helpers'

test('home: H1, primary CTA and the registration glyph are there from the first paint', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/'))
  await expect(page.locator('h1')).toContainText('Taide yhdistää')
  const cta = page.getByRole('link', { name: 'Liity jäseneksi' }).first()
  await expect(cta).toBeVisible()
  await expect(page.locator('svg .reg-light')).toHaveCount(1)
  await ready(page)
  // The intro removes itself after the moment (about 1.7 s) – nothing keeps looping.
  await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('intro')), { timeout: 5000 }).toBe(false)
  expect(errors).toEqual([])
})

test('home: "Nyt esillä" lists current exhibitions with venue and dates', async ({ page }) => {
  await page.goto(url('/'))
  const section = page.locator('section[aria-labelledby="now-title"]')
  await expect(section.locator('li').first()).toBeVisible()
  await expect(section).toContainText(/\d{4}/)
})

test('a membership CTA preselects the topic and membership type of the form', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/jasenyys'))
  await ready(page)
  await page.getByRole('link', { name: 'Liity kannattajajäseneksi' }).first().click()
  await expect(page).toHaveURL(/yhteystiedot\?aihe=jasenyys&laji=kannattajajasen/)
  await expect(page.locator('input[type="radio"][value="jasenyys"]')).toBeChecked()
  await expect(page.locator('select[name="membership"]')).toHaveValue('kannattajajasen')
  expect(errors).toEqual([])
})

test('a venue CTA preselects the exhibition venue and the Veturitori note', async ({ page }) => {
  await page.goto(url('/yhteystiedot?aihe=nayttelytila&tila=veturitori'))
  await ready(page)
  await expect(page.locator('select[name="venue"]')).toHaveValue('veturitori')
  await expect(page.locator('form[data-form]')).toContainText('Tarja Vatanen')
})

test('programme tabs switch with the keyboard', async ({ page }) => {
  await page.goto(url('/nayttelyt'))
  await ready(page)
  const tabs = page.getByRole('tab')
  await expect(tabs).toHaveCount(3)
  await tabs.first().focus()
  await page.keyboard.press('ArrowRight')
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toContainText('Kirsti Pekkinen')
})

test('the map loads only on request and points to the chosen venue', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: /Galleria Abeli/ }).click()
  await page.getByRole('button', { name: 'Näytä kartta' }).click()
  await expect(page.locator('iframe')).toHaveAttribute('src', /maps\.google\.com.*H%C3%A4yrisentie/)
})

test('membership FAQ answers open and close', async ({ page }) => {
  await page.goto(url('/jasenyys'))
  await ready(page)
  const first = page.locator('details.faq').first()
  await first.locator('summary').click()
  await expect(first).toHaveAttribute('open', '')
  await expect(first).toContainText('Kannattajajäseneksi')
})

test('artists page lists open slots from the published programme', async ({ page }) => {
  await page.goto(url('/taiteilijoille'))
  await ready(page)
  await expect(page.locator('section[aria-labelledby="open-title"]')).toContainText('2027')
})

test('no page links to or loads anything from the old website of the association', async ({ page }) => {
  // The new site replaces pieksamaenkuvataideseura.fi, which will be taken down.
  for (const route of pages) {
    await page.goto(url(route.path))
    const html = await page.content()
    expect(html, route.path).not.toContain('pieksamaenkuvataideseura.fi')
  }
})

test('history: the index lists every article and the documents are served by this site', async ({ page, request }) => {
  await page.goto(url('/seura/historia'))
  await expect(page.locator('h1')).toContainText('Historia')
  const cards = page.locator('section[aria-labelledby="memories-title"] li a')
  await expect(cards).toHaveCount(29)
  for (const name of ['Avaa historiikki', 'Avaa säännöt']) {
    const href = await page.getByRole('link', { name }).getAttribute('href')
    expect(href).toMatch(/^\/.*\/files\/.+\.pdf$|^files\/.+\.pdf$/)
    const res = await request.get(new URL(href!, page.url()).href)
    expect(res.status(), href!).toBe(200)
    expect(res.headers()['content-type']).toContain('application/pdf')
  }
})

test('history: an article is complete in the prerendered HTML and works after hydration', async ({ page, request }) => {
  const errors = trackErrors(page)
  const html = await (await request.get(url('/seura/historia/asematunnelin-maalaus'))).text()
  expect(html).toContain('Pieksämäen vanha asematunneli oli kosteanharmaa')
  expect(html).not.toContain('<template id="B:')
  await page.goto(url('/seura/historia/asematunnelin-maalaus'))
  await ready(page)
  await page.getByRole('link', { name: /Seuraava/ }).click()
  await expect(page).toHaveURL(/nayttelyyn-osallistuminen-on-tyota-ja-juhlaa/)
  await expect(page.getByText('Taideteoksen työstämisen luova prosessi')).toBeVisible()
  await expect(page.locator('h1')).toHaveText('Näyttelyyn osallistuminen on työtä ja juhlaa')
  expect(errors).toEqual([])
})

test('home: a member quote leads to the whole text on this site', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  await page.getByRole('link', { name: 'Lue koko kirjoitus' }).first().click()
  await expect(page).toHaveURL(/\/seura\/historia\/taide-antaa-uusia-ystavia/)
  await expect(page.locator('h1')).toHaveText('Taide antaa uusia ystäviä')
})
