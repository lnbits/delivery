import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
const {BASE_URL, ADMIN_TOKEN} = process.env
const endpoint = '/api/v1/ext/delivery'
async function call(
  path,
  method = 'GET',
  body,
  token = ADMIN_TOKEN,
  status = 200
) {
  const res = await fetch(
    BASE_URL + (path.startsWith('/api/') ? '' : endpoint) + path,
    {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? {Authorization: 'Bearer ' + token} : {})
      },
      body: JSON.stringify(body)
    }
  )
  assert.equal(
    res.status,
    status,
    method + ' ' + path + ' returned ' + res.status
  )
  return res.json()
}
const anonymous = await fetch(BASE_URL + endpoint + '/settings')
assert.ok([401, 403].includes(anonymous.status))
const password = randomUUID()
const {access_token: other} = await call(
  '/api/v1/auth/register',
  'POST',
  {username: 'second_owner', password, password_repeat: password},
  null
)
assert.ok(other)
await call('/api/v1/extension/delivery/enable', 'PUT', undefined, other)
assert.equal((await call('/settings')).currency, 'sat')
assert.ok((await call('/currencies')).currencies.includes('USD'))
await call('/settings', 'PUT', {
  currency: 'USD',
  available_regions: ['Europe', 'Asia']
})
assert.equal((await call('/settings', 'GET', undefined, other)).currency, 'sat')
const rule = {
  regions: ['Europe'],
  name: 'Europe',
  price: 12.3,
  weight_threshold: 200,
  price_per_g: 0.1
}
const duplicate = await Promise.all(
  [0, 1].map(() =>
    fetch(BASE_URL + endpoint + '/regions', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + ADMIN_TOKEN,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(rule)
    })
  )
)
assert.deepEqual(duplicate.map(r => r.status).sort(), [201, 400])
const {id} = await duplicate.find(r => r.status === 201).json()
assert.ok(id)
await call('/regions/' + id, 'GET', undefined, other, 404)
await call('/regions/' + id, 'PUT', rule, other, 404)
await call('/regions/' + id, 'DELETE', undefined, other, 404)
assert.equal(
  (await call('/regions/paginated', 'GET', undefined, other)).total,
  0
)
assert.equal((await call('/regions/paginated?search=eur&limit=1')).total, 1)
assert.equal((await call('/regions/paginated?offset=1')).data.length, 0)
assert.equal((await call('/regions/' + id)).name, 'Europe')
await call(
  '/regions/' + id,
  'PUT',
  {...rule, name: 'European zone'},
  ADMIN_TOKEN,
  201
)
const method = {title: 'Fast', regions: [id], cost_percentage: 10}
await call('/methods', 'POST', method, other, 400)
const fast = await call('/methods', 'POST', method, ADMIN_TOKEN, 201)
assert.equal((await call('/get_regions')).methods.length, 1)
const quote = await call('/calculate_price', 'POST', {
  region: 'Europe',
  weight: 205,
  method: fast.id
})
assert.equal(quote.final_price, 14.08)
await call('/methods/' + fast.id, 'PUT', {...method, title: 'Express'})
assert.equal((await call('/methods/' + fast.id)).title, 'Express')
await call('/methods/' + fast.id, 'DELETE')
await call('/regions/' + id, 'DELETE')
assert.equal((await call('/regions/paginated')).total, 0)
await call('/settings', 'PUT', {currency: 'sat', available_regions: []})
console.log(
  'Verified two-owner isolation, concurrent creation, CRUD, quotes and currency settings.'
)
import {createRequire} from 'node:module'
const {chromium} = createRequire(
  process.env.LNBITS_CORE_PATH + '/package.json'
)('playwright')
const browser = await chromium.launch()
try {
  const ctx = await browser.newContext()
  await ctx.addCookies([
    {
      name: 'cookie_access_token',
      value: ADMIN_TOKEN,
      httpOnly: true,
      url: BASE_URL
    },
    {name: 'is_lnbits_user_authorized', value: 'true', url: BASE_URL}
  ])
  const errors = []
  const page = await ctx.newPage()
  await page.addInitScript(() => {
    if (window === window.top)
      localStorage.setItem('lnbits.disclaimerShown', 'true')
  })
  page.setDefaultTimeout(15000)
  page.on('pageerror', err => errors.push(err.message))
  page.on('console', msg => {
    if (msg.type() === 'error' || /content security policy/i.test(msg.text()))
      errors.push(msg.text())
  })
  const isPython = Boolean(process.env.PYTHON_BASELINE)
  for (const [name, width, height, dark] of [
    ['desktop', 1440, 950, false],
    ['mobile', 390, 844, true]
  ]) {
    await page.setViewportSize({width, height})
    await page.goto(
      BASE_URL + (isPython ? '/shipping/' : '/ext/delivery') + '?dark=' + dark
    )
    const frame = isPython
      ? page
      : page.frameLocator('iframe.wasm-extension-frame')
    await frame.locator('#methodsCard').waitFor()
    await frame.locator(dark ? 'body.body--dark' : 'body.body--light').waitFor()
    await page.waitForTimeout(500)
    const acknowledge = page.getByText('I understand', {exact: true})
    if (await acknowledge.isVisible()) await acknowledge.click()
    await page.waitForTimeout(500)
    if (process.env.CAPTURE)
      await page.screenshot({path: process.env.CAPTURE + '/' + name + '.png'})
    await frame.locator('#settingsCard button').click()
    await frame.getByRole('button', {name: 'Cancel'}).click()
    await frame.getByRole('button', {name: 'New Method'}).click()
    await frame
      .locator('.q-dialog input')
      .first()
      .fill('Courier ' + name)
    await frame.getByRole('button', {name: 'Create'}).click()
    await frame
      .locator('#methodsCard')
      .getByText('Courier ' + name)
      .waitFor()
    await frame
      .locator('#methodsCard button')
      .filter({hasText: 'edit'})
      .first()
      .click()
    await frame
      .locator('.q-dialog input')
      .first()
      .fill('Express ' + name)
    await frame.getByRole('button', {name: 'Update'}).click()
    await frame
      .locator('#methodsCard')
      .getByText('Express ' + name)
      .waitFor()
    await frame
      .locator('#methodsCard button')
      .filter({hasText: 'cancel'})
      .first()
      .click()
    await frame.getByRole('button', {name: 'OK', exact: true}).click()
    await frame
      .locator('#methodsCard')
      .getByText('Express ' + name)
      .waitFor({state: 'detached'})
    console.log('Verified ' + name + ' dashboard, settings and method CRUD')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
