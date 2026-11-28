export type CityDataset = {
  regions: [id: number, arabic: string, english: string][]
  cities: [id: number, regionId: number, arabic: string, english: string][]
}

export type SaudiCity = {
  id: number
  name: { ar: string; en: string }
  region: { ar: string; en: string }
  searchNames: string[]
}

// Common English spellings supplement (and do not remove) the source transliterations.
const aliases: Record<number, string[]> = {
  21282: ['Riyadh', 'Ar Riyadh'], 18394: ['Jeddah', 'Jidda'],
  15423: ['Makkah', 'Mecca', 'Makkah Al Mukarramah'], 14001: ['Madinah', 'Medina', 'Al Madinah'],
  11048: ['Dammam', 'Ad Dammam'], 11045: ['Khobar', 'Al Khobar'],
  11049: ['Dhahran'], 19375: ['Tabuk'], 15718: ['Buraydah', 'Buraidah'],
  13674: ['Hail', 'Ha’il'], 19403: ['Taif', "Ta'if"], 1778: ['Arar'],
  6114: ['Unaizah', 'Unayzah', 'Onaizah'], 15716: ['Jazan', 'Jizan'],
  14244: ['Al Bahah', 'Al Baha'], 12532: ['Sakaka', 'Sakakah'],
}

const popularCityIds = [21282, 18394, 15423, 14001, 11048, 11045, 11049, 19375, 6166, 1339, 15718, 13674, 15716, 3731, 14244, 12532, 1778, 19403, 19366, 19269, 13789, 13427, 6114, 6121, 21207, 21200]
const popularRank = new Map(popularCityIds.map((id, index) => [id, index]))

export function normalizeCitySearch(value: string): string {
  return value.normalize('NFKD').toLowerCase()
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[^a-z0-9\u0621-\u064a]/g, '')
}

export function indexSaudiCities(data: CityDataset): SaudiCity[] {
  const regions = new Map(data.regions.map(([id, ar, en]) => [id, { ar, en }]))
  return data.cities.map(([id, regionId, ar, en]) => {
    const region = regions.get(regionId)
    if (!region) throw new Error(`Missing region ${regionId}`)
    return {
      id,
      name: { ar, en: aliases[id]?.[0] ?? en },
      region,
      searchNames: [ar, en, ...(aliases[id] ?? [])].map(normalizeCitySearch),
    }
  }).sort((a, b) => (popularRank.get(a.id) ?? 1000) - (popularRank.get(b.id) ?? 1000) || a.name.en.localeCompare(b.name.en))
}

export function searchSaudiCities(cities: SaudiCity[], query: string, limit = 30): SaudiCity[] {
  const normalized = normalizeCitySearch(query)
  if (!normalized) return cities.slice(0, limit)
  const matches = cities.flatMap((city) => {
    const rank = city.searchNames.reduce((best, name) => Math.min(best, name === normalized ? 0 : name.startsWith(normalized) ? 1 : name.includes(normalized) ? 2 : 3), 3)
    return rank < 3 ? [{ city, rank }] : []
  })
  return matches.sort((a, b) => a.rank - b.rank).slice(0, limit).map(({ city }) => city)
}

export function cityForEmail(city: SaudiCity): string {
  return `${city.name.en} / ${city.name.ar} — ${city.region.en} / ${city.region.ar}`
}
