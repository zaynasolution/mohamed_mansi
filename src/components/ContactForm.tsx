import { useRef, useState, type FormEvent } from 'react'
import { content, profile, type Language } from '../data/portfolio'
import { createContactPayload, emptyContactValues, fieldLimits, sendContact, validateContact, type ContactErrors, type ContactField, type SubmissionError } from '../lib/contact'
import { CityInput } from './CityInput'
import { Icon } from './Icon'
import './contact-form.css'

export function ContactForm({ language }: { language: Language }) {
  const text = content[language].contact.form
  const [values, setValues] = useState({ ...emptyContactValues })
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [submissionError, setSubmissionError] = useState<SubmissionError>('error')
  const [resetKey, setResetKey] = useState(0)
  const form = useRef<HTMLFormElement>(null)
  const submitting = useRef(false)

  function updateValue(field: ContactField, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => ({ ...previous, [field]: undefined }))
    if (status !== 'sending') setStatus('idle')
  }

  function checkFields() {
    const nextErrors = validateContact(values)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0] as ContactField | undefined
    if (firstInvalid) {
      form.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${firstInvalid}"]`)?.focus()
      return false
    }
    return true
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return
    setStatus('idle')
    if (!checkFields()) return
    submitting.current = true
    const honeypot = new FormData(event.currentTarget).get('_gotcha')?.toString() ?? ''
    setStatus('sending')
    const result = await sendContact(profile.formspreeEndpoint, createContactPayload(values, language, honeypot))
    if (result.ok) {
      setValues({ ...emptyContactValues })
      setErrors({})
      setResetKey((previous) => previous + 1)
      form.current?.reset()
      setStatus('success')
    } else {
      setSubmissionError(result.error)
      setStatus('error')
    }
    submitting.current = false
  }

  function continueVerification() {
    if (!checkFields() || !form.current) return
    // Let Formspree show its hosted challenge, without disabling any spam protection.
    HTMLFormElement.prototype.submit.call(form.current)
  }

  const isSubmitting = status === 'sending'
  const fieldError = (field: ContactField) => errors[field] ? text[errors[field]] : undefined

  return (
    <form ref={form} className="contact-form" action={profile.formspreeEndpoint} method="POST" onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title" aria-busy={isSubmitting}>
      <div className="form-heading"><h3 id="contact-form-title">{text.title}</h3><p>{text.required}</p></div>
      <input type="hidden" name="subject" value={text.subject} />
      <input type="hidden" name="language" value={language === 'ar' ? 'العربية' : 'English'} />
      <input type="text" name="_gotcha" className="form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <fieldset disabled={isSubmitting}>
        <div className="form-fields">
          <div className="form-field">
            <label htmlFor="contact-name">{text.name}</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" dir="auto" required maxLength={fieldLimits.name} placeholder={text.namePlaceholder} value={values.name} onChange={(event) => updateValue('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
            {errors.name && <p className="field-error" id="name-error">{fieldError('name')}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="contact-phone">{text.phone}</label>
            <input id="contact-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required maxLength={fieldLimits.phone} placeholder={text.phonePlaceholder} value={values.phone} onChange={(event) => updateValue('phone', event.target.value)} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
            {errors.phone && <p className="field-error" id="phone-error">{fieldError('phone')}</p>}
          </div>
          <CityInput key={resetKey} language={language} value={values.city} onChange={(value) => updateValue('city', value)} disabled={isSubmitting} error={fieldError('city')} />
          <div className="form-field">
            <label htmlFor="contact-company">{text.company}</label>
            <input id="contact-company" name="company" type="text" autoComplete="organization" dir="auto" required maxLength={fieldLimits.company} placeholder={text.companyPlaceholder} value={values.company} onChange={(event) => updateValue('company', event.target.value)} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? 'company-error' : undefined} />
            {errors.company && <p className="field-error" id="company-error">{fieldError('company')}</p>}
          </div>
          <div className="form-field form-field-wide">
            <label htmlFor="contact-message">{text.note}</label>
            <textarea id="contact-message" name="message" rows={3} dir="auto" required maxLength={fieldLimits.message} placeholder={text.notePlaceholder} value={values.message} onChange={(event) => updateValue('message', event.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={`message-hint${errors.message ? 'message-error' : ''}`} />
            <p className="field-hint" id="message-hint">{text.noteLimit}</p>
            {errors.message && <p className="field-error" id="message-error">{fieldError('message')}</p>}
          </div>
        </div>
        <button type="submit" className="button button-primary form-submit" disabled={isSubmitting}><Icon name="mail" />{isSubmitting ? text.submitting : text.submit}</button>
      </fieldset>
      <p className="form-privacy">{text.privacy}</p>
      <div className="form-status" role="status" aria-live="polite" aria-atomic="true">
        {status === 'sending' && <p>{text.submitting}</p>}
        {status === 'success' && <p className="form-success">{text.success}</p>}
      </div>
      {Object.values(errors).some(Boolean) && <p className="form-error" role="alert">{text.validationSummary}</p>}
      {status === 'error' && <div className="form-error" role="alert"><p>{text[submissionError]}</p>{submissionError === 'verificationError' && <button type="button" className="verification-button" onClick={continueVerification}>{text.verify}</button>}</div>}
    </form>
  )
}
