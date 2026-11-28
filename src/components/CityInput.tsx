import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { content, type Language } from '../data/portfolio'
import { cityForEmail, indexSaudiCities, searchSaudiCities, type CityDataset, type SaudiCity } from '../lib/saudiCities'
import cityDatasetUrl from '../data/saudi-cities.json?url'

// The full registry is downloaded only when the visitor focuses the city field.
let citiesPromise: Promise<SaudiCity[]> | undefined
function loadCities() {
  citiesPromise ??= fetch(cityDatasetUrl, { signal: AbortSignal.timeout(10_000) })
    .then((response) => {
      if (!response.ok) throw new Error('City data unavailable')
      return response.json() as Promise<CityDataset>
    })
    .then(indexSaudiCities)
    .catch((error: unknown) => { citiesPromise = undefined; throw error })
  return citiesPromise
}

type CityInputProps = {
  language: Language
  value: string
  onChange: (value: string) => void
  disabled: boolean
  error?: string
}

export function CityInput({ language, value, onChange, disabled, error }: CityInputProps) {
  const text = content[language].contact.form
  const listId = useId()
  const [cities, setCities] = useState<SaudiCity[]>([])
  const [loadState, setLoadState] = useState<'idle' | 'ready' | 'error'>('idle')
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<SaudiCity | null>(null)
  const [activeIndex, setActiveIndex] = useState(-1)
  const list = useRef<HTMLUListElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const isOpen = open && !disabled
  const matches = useMemo(() => searchSaudiCities(cities, selected ? '' : value), [cities, selected, value])

  useEffect(() => {
    if (!isOpen || loadState !== 'idle') return
    let cancelled = false
    loadCities().then((result) => {
      if (!cancelled) { setCities(result); setLoadState('ready') }
    }).catch(() => { if (!cancelled) setLoadState('error') })
    return () => { cancelled = true }
  }, [isOpen, loadState])

  useEffect(() => {
    if (isOpen && activeIndex >= 0) list.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, isOpen])

  function selectCity(city: SaudiCity) {
    input.current?.focus({ preventScroll: true })
    setSelected(city)
    onChange(cityForEmail(city))
    setOpen(false)
    setActiveIndex(-1)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
      setActiveIndex((current) => event.key === 'ArrowDown' ? Math.min(current + 1, matches.length - 1) : Math.max(current - 1, 0))
    } else if (event.key === 'Enter' && isOpen && matches[activeIndex]) {
      event.preventDefault()
      selectCity(matches[activeIndex])
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault()
      setOpen(false)
      setActiveIndex(-1)
    }
  }

  return (
    <div className="form-field city-field" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) { setOpen(false); setActiveIndex(-1) }
    }}>
      <label htmlFor="contact-city">{text.city}</label>
      <div className="city-input-wrap">
        <input
          ref={input} id="contact-city" name="city" type="text" role="combobox" required maxLength={200}
          autoComplete="off" spellCheck={false} disabled={disabled}
          value={selected ? `${selected.name[language]} — ${selected.region[language]}` : value}
          placeholder={text.cityPlaceholder} aria-autocomplete="list" aria-expanded={isOpen}
          aria-controls={isOpen ? listId : undefined}
          aria-activedescendant={isOpen && matches[activeIndex] ? `${listId}-${matches[activeIndex].id}` : undefined}
          aria-invalid={Boolean(error)} aria-describedby={`city-hint${error ? ' city-error' : ''}`}
          onFocus={() => { setOpen(true); if (loadState === 'error') setLoadState('idle') }}
          onChange={(event) => { setSelected(null); onChange(event.target.value); setOpen(true); setActiveIndex(-1) }}
          onKeyDown={handleKeyDown}
        />
        <span className="city-chevron" aria-hidden="true" />
        {isOpen && <div className="city-dropdown">
          <p className="city-feedback" role="status">
            {loadState === 'idle' ? text.cityLoading : loadState === 'error' ? text.cityUnavailable : matches.length ? text.cityResults : text.cityNoResults}
          </p>
          <ul id={listId} ref={list} role="listbox" aria-label={text.city}>
            {matches.map((city, index) => <li
              key={city.id} id={`${listId}-${city.id}`} role="option" tabIndex={-1} aria-selected={activeIndex === index}
              onPointerDown={(event) => { if (event.pointerType === 'mouse') event.preventDefault() }}
              onClick={() => selectCity(city)}
            ><span>{city.name[language]}</span><small>{city.region[language]}</small></li>)}
          </ul>
        </div>}
      </div>
      <p className="field-hint" id="city-hint">{text.cityHint}</p>
      {error && <p className="field-error" id="city-error">{error}</p>}
    </div>
  )
}
