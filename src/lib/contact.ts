import { content } from '../data/portfolio.ts'

export type ContactValues = {
  name: string
  phone: string
  city: string
  company: string
  message: string
}

export type ContactField = keyof ContactValues
export type FieldError = 'requiredError' | 'phoneError' | 'lengthError'
export type ContactErrors = Partial<Record<ContactField, FieldError>>
export type SubmissionError = 'error' | 'networkError' | 'rateLimitError' | 'unavailableError' | 'verificationError'

export const fieldLimits: Record<ContactField, number> = { name: 120, phone: 32, city: 200, company: 160, message: 600 }
export const emptyContactValues: ContactValues = { name: '', phone: '', city: '', company: '', message: '' }

export function normalizePhone(value: string): string {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0))
    .replace(/[\s().-]/g, '')
    .replace(/^00/, '+')
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  for (const field of Object.keys(fieldLimits) as ContactField[]) {
    const value = values[field].trim()
    if (!value) errors[field] = 'requiredError'
    else if (value.length > fieldLimits[field]) errors[field] = 'lengthError'
  }
  if (!errors.phone && !/^\+?[0-9]{7,15}$/.test(normalizePhone(values.phone))) errors.phone = 'phoneError'
  return errors
}

/** Only the form's configured Formspree recipients receive this submission. */
export function createContactPayload(values: ContactValues, language: 'en' | 'ar', honeypot = ''): FormData {
  const payload = new FormData()
  for (const field of Object.keys(fieldLimits) as ContactField[]) {
    payload.set(field, field === 'phone' ? normalizePhone(values[field]) : values[field].trim())
  }
  payload.set('subject', content[language].contact.form.subject)
  payload.set('language', language === 'ar' ? 'العربية' : 'English')
  payload.set('_gotcha', honeypot)
  return payload
}

type FormspreeResponse = { ok?: boolean; error?: string; errors?: { code?: string; message?: string }[] }

/** No automatic retries: a network timeout can happen after a message was accepted. */
export async function sendContact(
  endpoint: string,
  payload: FormData,
  request: typeof fetch = fetch,
): Promise<{ ok: true } | { ok: false; error: SubmissionError }> {
  try {
    const response = await request(endpoint, {
      method: 'POST',
      body: payload,
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(20_000),
      credentials: 'omit',
    })
    // An HTML redirect or challenge must never look like a successful submission.
    const body: unknown = await response.json().catch(() => null)
    const data = body && typeof body === 'object' && !Array.isArray(body) ? body as FormspreeResponse : null
    if (response.status === 429) return { ok: false, error: 'rateLimitError' }
    const codes = Array.isArray(data?.errors) ? data.errors.map((error) => error.code ?? '') : []
    if (codes.some((code) => /CAPTCHA|CHALLENGE/i.test(code))) return { ok: false, error: 'verificationError' }
    if ([403, 404, 410].includes(response.status) || codes.some((code) => ['INACTIVE', 'BLOCKED', 'FORM_NOT_FOUND', 'PROJECT_NOT_FOUND'].includes(code))) {
      return { ok: false, error: 'unavailableError' }
    }
    if (!response.ok || !data || data.ok === false || data.error || data.errors?.length) return { ok: false, error: 'error' }
    return { ok: true }
  } catch {
    return { ok: false, error: 'networkError' }
  }
}
