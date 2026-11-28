import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { content, profile } from '../src/data/portfolio.ts'
import { createContactPayload, normalizePhone, sendContact, validateContact } from '../src/lib/contact.ts'
import { cityForEmail, indexSaudiCities, searchSaudiCities } from '../src/lib/saudiCities.ts'

const dataset = JSON.parse(readFileSync(new URL('../src/data/saudi-cities.json', import.meta.url), 'utf8'))
const cities = indexSaudiCities(dataset)
const valid = { name: 'Test Visitor', phone: '+966 50 123 4567', city: 'Riyadh', company: 'Example Company', message: 'This is local test data and is never sent.' }
const jsonResponse = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

test('all five fields reject blank and whitespace-only values', () => {
  const errors = validateContact({ name: ' ', phone: '', city: '\t', company: '\n', message: '  ' })
  assert.deepEqual(errors, { name: 'requiredError', phone: 'requiredError', city: 'requiredError', company: 'requiredError', message: 'requiredError' })
  assert.deepEqual(validateContact(valid), {})
})

test('phone validation supports Saudi, international, and Arabic-digit numbers', () => {
  assert.equal(normalizePhone('٠٠٩٦٦ (٥٠) ١٢٣-٤٥٦٧'), '+966501234567')
  assert.equal(normalizePhone('+۹۶۶ ۵۰ ۱۲۳ ۴۵۶۷'), '+966501234567')
  for (const phone of ['0501234567', '+44 20 1234 5678', '٠٥٠١٢٣٤٥٦٧']) assert.equal(validateContact({ ...valid, phone }).phone, undefined)
  for (const phone of ['abc', '1234', '+966 phone', '1234567890123456', '++966501234567']) assert.equal(validateContact({ ...valid, phone }).phone, 'phoneError')
})

test('the short note and other fields have enforced length limits', () => {
  assert.equal(validateContact({ ...valid, message: 'x'.repeat(600) }).message, undefined)
  assert.equal(validateContact({ ...valid, message: 'x'.repeat(601) }).message, 'lengthError')
  assert.equal(validateContact({ ...valid, company: 'x'.repeat(161) }).company, 'lengthError')
})

test('the city asset retains the full source directory with valid region links', () => {
  assert.equal(dataset.cities.length, 15513)
  assert.equal(dataset.regions.length, 13)
  assert.equal(new Set(cities.map((city) => city.id)).size, cities.length)
  assert.equal(new Set(dataset.cities.map((city) => city[1])).size, 13)
  assert.ok(cities.every((city) => city.name.en && city.name.ar && city.region.en && city.region.ar))
})

test('city search finds major cities by English aliases and Arabic spelling variants', () => {
  for (const [query, id] of [['Riyadh', 21282], ['الرِّيَاض', 21282], ['Mecca', 15423], ['Medina', 14001], ['Dhahran', 11049], ['Tabuk', 19375], ['ابها', 6166], ['Buraidah', 15718], ['Unaizah', 6114]]) {
    assert.equal(searchSaudiCities(cities, query)[0]?.id, id, query)
  }
})

test('city search reaches small localities while limiting rendered suggestions', () => {
  assert.ok(searchSaudiCities(cities, 'المنطرح وابو الحجر').some((city) => city.id === 1))
  assert.equal(searchSaudiCities(cities, '').length, 30)
  assert.equal(searchSaudiCities(cities, 'no-such-city-99999').length, 0)
})

test('duplicate city names retain their region to distinguish them', () => {
  const matches = searchSaudiCities(cities, 'Arar')
  assert.ok(matches.some((city) => city.id === 1778 && city.region.en === 'Northern Borders'))
  assert.ok(matches.some((city) => city.id === 2007 && city.region.en === 'Al Madinah Al Munawwarah'))
})

test('submission contains all five requested fields and preserves the full bilingual city', () => {
  const selectedCity = searchSaudiCities(cities, 'Riyadh')[0]
  const payload = createContactPayload({ ...valid, name: ' Test Visitor ', city: cityForEmail(selectedCity), phone: '٠٥٠١٢٣٤٥٦٧' }, 'ar')
  assert.equal(payload.get('name'), 'Test Visitor')
  assert.equal(payload.get('phone'), '0501234567')
  assert.equal(payload.get('city'), 'Riyadh / الرياض — Riyadh / الرياض')
  assert.equal(payload.get('company'), valid.company)
  assert.equal(payload.get('message'), valid.message)
  assert.equal(payload.get('subject'), content.ar.contact.form.subject)
  assert.equal(payload.get('language'), 'العربية')
  assert.equal(payload.get('_gotcha'), '')
  assert.equal(payload.has('email'), false)
})

test('successful submission uses the supplied endpoint and requires a successful response', async () => {
  let calls = 0
  const payload = createContactPayload(valid, 'en')
  const result = await sendContact(profile.formspreeEndpoint, payload, async (url, options) => {
    calls++
    assert.equal(url, 'https://formspree.io/f/xeagwkrp')
    assert.equal(options.method, 'POST')
    assert.equal(options.headers.Accept, 'application/json')
    assert.equal(options.body, payload)
    assert.equal(options.credentials, 'omit')
    assert.ok(options.signal instanceof AbortSignal)
    return jsonResponse({ ok: true, next: '/thanks' })
  })
  assert.equal(calls, 1)
  assert.deepEqual(result, { ok: true })
})

test('rate limits, disabled forms, and validation errors never report success', async () => {
  for (const [response, expected] of [
    [jsonResponse({ errors: [{ code: 'REQUIRED_FIELD_EMPTY' }] }, 400), 'error'],
    [jsonResponse({}, 429), 'rateLimitError'],
    [jsonResponse({ errors: [{ code: 'INACTIVE' }] }, 400), 'unavailableError'],
    [jsonResponse({ errors: [{ code: 'FORM_NOT_FOUND' }] }, 404), 'unavailableError'],
    [jsonResponse({ error: 'Server error' }, 500), 'error'],
    [jsonResponse({ ok: false }), 'error'],
  ]) {
    assert.deepEqual(await sendContact(profile.formspreeEndpoint, createContactPayload(valid, 'en'), async () => response), { ok: false, error: expected })
  }
})

test('a CAPTCHA response offers verification instead of a false success', async () => {
  assert.deepEqual(await sendContact(profile.formspreeEndpoint, createContactPayload(valid, 'en'), async () => jsonResponse({ errors: [{ code: 'RECAPTCHA_FAILED' }] }, 400)), { ok: false, error: 'verificationError' })
})

test('HTML and malformed JSON responses are not treated as delivered messages', async () => {
  for (const body of ['<!doctype html><title>Verification required</title>', '{bad json', '"unexpected response"', '[]', 'null']) {
    assert.deepEqual(await sendContact(profile.formspreeEndpoint, createContactPayload(valid, 'en'), async () => new Response(body)), { ok: false, error: 'error' })
  }
})

test('network failure retains an unconfirmed state and never retries automatically', async () => {
  let calls = 0
  const result = await sendContact(profile.formspreeEndpoint, createContactPayload(valid, 'en'), async () => { calls++; throw new TypeError('Failed to fetch') })
  assert.deepEqual(result, { ok: false, error: 'networkError' })
  assert.equal(calls, 1)
})
