import { useEffect, useMemo, useState } from 'react'
import '../WeatherApp.css'

const STORAGE_KEY = 'rk-weather-app-v1'
const DATA_FRESHNESS_MS = 1000 * 60 * 60 * 24 * 30
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const STEP_DEFINITIONS = MONTHS.flatMap((month, monthIndex) => {
  const lastDay = new Date(2025, monthIndex + 1, 0).getDate()
  return [
    {
      step: monthIndex * 2,
      month,
      monthIndex,
      startDay: 1,
      endDay: 15,
      label: `${month} 1-15`,
      midDay: 8,
    },
    {
      step: monthIndex * 2 + 1,
      month,
      monthIndex,
      startDay: 16,
      endDay: lastDay,
      label: `${month} 16-${lastDay}`,
      midDay: Math.round((16 + lastDay) / 2),
    },
  ]
})

function loadStoredWeatherState() {
  if (typeof window === 'undefined') {
    return { cities: [], weatherByCityId: {}, selectedStep: 0 }
  }

  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    return {
      cities: Array.isArray(parsed.cities) ? parsed.cities : [],
      weatherByCityId: parsed.weatherByCityId && typeof parsed.weatherByCityId === 'object' ? parsed.weatherByCityId : {},
      selectedStep: Number.isInteger(parsed.selectedStep) ? Math.min(23, Math.max(0, parsed.selectedStep)) : 0,
    }
  } catch {
    return { cities: [], weatherByCityId: {}, selectedStep: 0 }
  }
}

function average(values) {
  if (!values.length) return null
  return values.reduce((sum, value) => sum + value, 0) / values.length
}

function averageTimeMinutes(values) {
  if (!values.length) return null
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
}

function mode(values) {
  if (!values.length) return null
  const counts = new Map()
  values.forEach((value) => counts.set(value, (counts.get(value) || 0) + 1))
  return [...counts.entries()].sort((left, right) => right[1] - left[1])[0][0]
}

function parseLocalTimeToMinutes(value) {
  if (!value || typeof value !== 'string') return null
  const time = value.split('T')[1]
  if (!time) return null
  const [hours, minutes] = time.split(':').map(Number)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return null
  return hours * 60 + minutes
}

function formatClockFromMinutes(totalMinutes) {
  if (totalMinutes == null) return '—'
  const hours24 = Math.floor(totalMinutes / 60) % 24
  const minutes = totalMinutes % 60
  const suffix = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 || 12
  return `${hours12}:${String(minutes).padStart(2, '0')} ${suffix}`
}

function roundTemperature(value) {
  return value == null ? '—' : `${Math.round(value)}°`
}

function roundPrecipitation(value) {
  return value == null ? '—' : `${Math.round(value * 10) / 10} mm`
}

function weatherLabelFromCode(code) {
  if (code === 0) return 'Clear sky'
  if ([1].includes(code)) return 'Mostly clear'
  if ([2].includes(code)) return 'Partly cloudy'
  if ([3].includes(code)) return 'Overcast'
  if ([45, 48].includes(code)) return 'Fog'
  if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle'
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain'
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow'
  if ([95, 96, 99].includes(code)) return 'Thunderstorm'
  return 'Variable'
}

function getTimezoneOffsetMinutes(date, timeZone) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  })

  const parts = Object.fromEntries(
    formatter
      .formatToParts(date)
      .filter((part) => part.type !== 'literal')
      .map((part) => [part.type, part.value]),
  )

  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second),
  )

  return Math.round((asUtc - date.getTime()) / 60000)
}

function formatAheadBehind(offsetMinutes) {
  if (!offsetMinutes) return 'Same time'
  const absolute = Math.abs(offsetMinutes)
  const hours = Math.floor(absolute / 60)
  const minutes = absolute % 60
  const paddedMinutes = minutes ? ` ${minutes}m` : ''
  return `${hours}h${paddedMinutes} ${offsetMinutes > 0 ? 'ahead' : 'behind'}`
}

function buildReferenceDate(step, now) {
  const definition = STEP_DEFINITIONS[step] || STEP_DEFINITIONS[0]
  return new Date(
    now.getFullYear(),
    definition.monthIndex,
    definition.midDay,
    now.getHours(),
    now.getMinutes(),
    0,
    0,
  )
}

function stepFromDate(date) {
  return date.getMonth() * 2 + (date.getDate() <= 15 ? 0 : 1)
}

function createCityId(result) {
  return result.id ? `geo-${result.id}` : `geo-${result.latitude}-${result.longitude}-${result.name}`
}

function createCityRecord(result) {
  return {
    id: createCityId(result),
    name: result.name,
    country: result.country,
    admin1: result.admin1 || '',
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone,
  }
}

async function searchCities(query) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`,
  )

  if (!response.ok) {
    throw new Error('City search failed.')
  }

  const payload = await response.json()
  return Array.isArray(payload.results) ? payload.results.map(createCityRecord) : []
}

function buildBucketsFromDaily(city, daily) {
  const bucketEntries = STEP_DEFINITIONS.map((definition) => ({
    ...definition,
    temps: [],
    highs: [],
    lows: [],
    precipitation: [],
    humidity: [],
    weatherCodes: [],
    sunriseMinutes: [],
    sunsetMinutes: [],
  }))

  daily.time.forEach((dateValue, index) => {
    const [year, month, day] = dateValue.split('-').map(Number)
    if (!year || !month || !day) return
    const step = (month - 1) * 2 + (day <= 15 ? 0 : 1)
    const bucket = bucketEntries[step]
    if (!bucket) return

    bucket.temps.push(daily.temperature_2m_mean[index])
    bucket.highs.push(daily.temperature_2m_max[index])
    bucket.lows.push(daily.temperature_2m_min[index])
    bucket.precipitation.push(daily.precipitation_sum[index])
    bucket.humidity.push(daily.relative_humidity_2m_mean[index])
    bucket.weatherCodes.push(daily.weather_code[index])

    const sunriseMinutes = parseLocalTimeToMinutes(daily.sunrise[index])
    const sunsetMinutes = parseLocalTimeToMinutes(daily.sunset[index])

    if (sunriseMinutes != null) bucket.sunriseMinutes.push(sunriseMinutes)
    if (sunsetMinutes != null) bucket.sunsetMinutes.push(sunsetMinutes)
  })

  return bucketEntries.map((bucket) => {
    const weatherCode = mode(bucket.weatherCodes)

    return {
      step: bucket.step,
      label: bucket.label,
      avgTemp: average(bucket.temps),
      avgHigh: average(bucket.highs),
      avgLow: average(bucket.lows),
      avgPrecipitation: average(bucket.precipitation),
      avgHumidity: average(bucket.humidity),
      weatherCode,
      condition: weatherLabelFromCode(weatherCode),
      sunriseMinutes: averageTimeMinutes(bucket.sunriseMinutes),
      sunsetMinutes: averageTimeMinutes(bucket.sunsetMinutes),
    }
  })
}

async function fetchWeatherForCity(city) {
  const url = new URL('https://archive-api.open-meteo.com/v1/archive')
  url.searchParams.set('latitude', String(city.latitude))
  url.searchParams.set('longitude', String(city.longitude))
  url.searchParams.set('start_date', '2025-01-01')
  url.searchParams.set('end_date', '2025-12-31')
  url.searchParams.set(
    'daily',
    [
      'weather_code',
      'temperature_2m_mean',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'relative_humidity_2m_mean',
      'sunrise',
      'sunset',
    ].join(','),
  )
  url.searchParams.set('timezone', city.timezone)

  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(`Unable to load weather data for ${city.name}.`)
  }

  const payload = await response.json()
  if (!payload.daily || !Array.isArray(payload.daily.time)) {
    throw new Error(`Weather data for ${city.name} was incomplete.`)
  }

  return {
    cityId: city.id,
    cityName: city.name,
    timezone: city.timezone,
    fetchedAt: new Date().toISOString(),
    buckets: buildBucketsFromDaily(city, payload.daily),
  }
}

function isWeatherEntryFresh(entry) {
  if (!entry?.fetchedAt) return false
  const age = Date.now() - new Date(entry.fetchedAt).getTime()
  return Number.isFinite(age) && age < DATA_FRESHNESS_MS
}

function reorderCities(cities, draggedCityId, targetCityId) {
  if (draggedCityId === targetCityId) return cities
  const draggedIndex = cities.findIndex((city) => city.id === draggedCityId)
  const targetIndex = cities.findIndex((city) => city.id === targetCityId)
  if (draggedIndex === -1 || targetIndex === -1) return cities

  const next = [...cities]
  const [draggedCity] = next.splice(draggedIndex, 1)
  next.splice(targetIndex, 0, draggedCity)
  return next
}

function WeatherTile({
  city,
  weatherEntry,
  selectedStep,
  now,
  onRemove,
  isRefreshing,
  errorMessage,
  onDragStart,
  onDropOnTile,
  onDragEnd,
  isDragged,
}) {
  const bucket = weatherEntry?.buckets?.[selectedStep]
  const referenceDate = buildReferenceDate(selectedStep, now)
  const localTime = new Intl.DateTimeFormat('en-US', {
    timeZone: city.timezone,
    hour: 'numeric',
    minute: '2-digit',
  }).format(referenceDate)

  const viewerTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const cityOffset = getTimezoneOffsetMinutes(referenceDate, city.timezone)
  const viewerOffset = getTimezoneOffsetMinutes(referenceDate, viewerTimeZone)
  const relativeOffset = formatAheadBehind(cityOffset - viewerOffset)

  return (
    <article
      className={`weather-card${isDragged ? ' weather-card-dragged' : ''}`}
      draggable
      onDragStart={() => onDragStart(city.id)}
      onDragEnd={onDragEnd}
      onDragOver={(event) => event.preventDefault()}
      onDrop={() => onDropOnTile(city.id)}
    >
      <div className="weather-card-header">
        <div className="weather-city">
          <h3>{city.name}</h3>
          <span>{city.country}{city.admin1 ? `, ${city.admin1}` : ''}</span>
        </div>
        <button className="weather-remove" type="button" onClick={() => onRemove(city.id)} aria-label={`Remove ${city.name}`}>
          ×
        </button>
      </div>

      <div className="weather-card-main">
        <div className="weather-temp-block">
          <p className="weather-temp">{roundTemperature(bucket?.avgTemp)}</p>
          <span className="weather-condition">{errorMessage || bucket?.condition || 'Loading weather'}</span>
        </div>

        <div className="weather-range">
          <strong>{roundTemperature(bucket?.avgHigh)}</strong>
          <span>High</span>
          <strong>{roundTemperature(bucket?.avgLow)}</strong>
          <span>Low</span>
        </div>
      </div>

      <div className="weather-card-meta">
        <div className="weather-stat">
          <span>Local time</span>
          <strong>{localTime}</strong>
        </div>
        <div className="weather-stat">
          <span>Difference</span>
          <strong>{relativeOffset}</strong>
        </div>
      </div>

      <div className="weather-card-footer">
        <div className="weather-stat">
          <span>Sunrise</span>
          <strong>{formatClockFromMinutes(bucket?.sunriseMinutes)}</strong>
        </div>
        <div className="weather-stat">
          <span>Sunset</span>
          <strong>{formatClockFromMinutes(bucket?.sunsetMinutes)}</strong>
        </div>
        <div className="weather-stat">
          <span>Precipitation</span>
          <strong>{roundPrecipitation(bucket?.avgPrecipitation)}</strong>
        </div>
        <div className="weather-stat">
          <span>Humidity</span>
          <strong>{bucket?.avgHumidity == null ? '—' : `${Math.round(bucket.avgHumidity)}%`}</strong>
        </div>
      </div>

      {isRefreshing ? <div className="weather-refreshing">Refreshing cached weather…</div> : null}
    </article>
  )
}

export function WeatherApp() {
  const storedState = useMemo(() => loadStoredWeatherState(), [])
  const [cities, setCities] = useState(storedState.cities)
  const [weatherByCityId, setWeatherByCityId] = useState(storedState.weatherByCityId)
  const [selectedStep, setSelectedStep] = useState(storedState.selectedStep)
  const [query, setQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchState, setSearchState] = useState({ loading: false, error: '' })
  const [refreshingCityIds, setRefreshingCityIds] = useState([])
  const [cityErrors, setCityErrors] = useState({})
  const [draggedCityId, setDraggedCityId] = useState('')
  const [now, setNow] = useState(() => new Date())
  const currentStep = stepFromDate(now)
  const sliderProgress = selectedStep / 23

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        cities,
        weatherByCityId,
        selectedStep,
      }),
    )
  }, [cities, weatherByCityId, selectedStep])

  useEffect(() => {
    const staleCities = cities.filter(
      (city) =>
        !isWeatherEntryFresh(weatherByCityId[city.id]) &&
        !refreshingCityIds.includes(city.id) &&
        !cityErrors[city.id],
    )
    if (!staleCities.length) return

    let isCancelled = false
    setRefreshingCityIds(staleCities.map((city) => city.id))

    Promise.allSettled(
      staleCities.map(async (city) => {
        const weatherEntry = await fetchWeatherForCity(city)
        return { cityId: city.id, weatherEntry }
      }),
    ).then((results) => {
      if (isCancelled) return

      const successfulResults = results.filter((result) => result.status === 'fulfilled')
      if (successfulResults.length) {
        setWeatherByCityId((current) => {
          const next = { ...current }
          successfulResults.forEach((result) => {
            next[result.value.cityId] = result.value.weatherEntry
          })
          return next
        })
      }

      setCityErrors((current) => {
        const next = { ...current }
        results.forEach((result, index) => {
          const cityId = staleCities[index].id
          if (result.status === 'fulfilled') {
            delete next[cityId]
          } else {
            next[cityId] = result.reason?.message || `Unable to refresh ${staleCities[index].name}.`
          }
        })
        return next
      })
      setRefreshingCityIds([])
    })

    return () => {
      isCancelled = true
    }
  }, [cities, weatherByCityId, refreshingCityIds, cityErrors])

  useEffect(() => {
    const trimmedQuery = query.trim()

    if (trimmedQuery.length < 2) {
      setSearchResults([])
      setSearchState({ loading: false, error: '' })
      return undefined
    }

    let isCancelled = false
    const timeoutId = window.setTimeout(async () => {
      setSearchState({ loading: true, error: '' })

      try {
        const results = await searchCities(trimmedQuery)
        if (isCancelled) return
        setSearchResults(results)
        setSearchState({
          loading: false,
          error: results.length ? '' : 'No city matches came back. Try a broader search.',
        })
      } catch (error) {
        if (isCancelled) return
        setSearchResults([])
        setSearchState({ loading: false, error: error.message || 'City search failed.' })
      }
    }, 220)

    return () => {
      isCancelled = true
      window.clearTimeout(timeoutId)
    }
  }, [query])

  async function handleAddCity(city) {
    if (cities.some((savedCity) => savedCity.id === city.id)) {
      setSearchState({ loading: false, error: `${city.name} is already in your list.` })
      setSearchResults([])
      setQuery('')
      return
    }

    setCities((current) => [...current, city])
    setSearchResults([])
    setQuery('')
    setSearchState({ loading: false, error: '' })
    setRefreshingCityIds((current) => [...current, city.id])
    setCityErrors((current) => {
      const next = { ...current }
      delete next[city.id]
      return next
    })

    try {
      const weatherEntry = await fetchWeatherForCity(city)
      setWeatherByCityId((current) => ({
        ...current,
        [city.id]: weatherEntry,
      }))
    } catch (error) {
      setCities((current) => current.filter((savedCity) => savedCity.id !== city.id))
      setSearchState({
        loading: false,
        error: error.message || `Weather data for ${city.name} could not be loaded.`,
      })
    } finally {
      setRefreshingCityIds((current) => current.filter((cityId) => cityId !== city.id))
    }
  }

  function handleRemoveCity(cityId) {
    setCities((current) => current.filter((city) => city.id !== cityId))
    setWeatherByCityId((current) => {
      const next = { ...current }
      delete next[cityId]
      return next
    })
    setCityErrors((current) => {
      const next = { ...current }
      delete next[cityId]
      return next
    })
  }

  function handleTileDrop(targetCityId) {
    if (!draggedCityId) return
    setCities((current) => reorderCities(current, draggedCityId, targetCityId))
    setDraggedCityId('')
  }

  return (
    <section className="weather-page">
      <div className="weather-shell">
        <div className="weather-toolbar">
          <aside className="weather-search weather-search-compact">
            <div className="weather-search-form">
              <input
                className="weather-search-input"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search cities"
              />
            </div>

            {searchState.error ? <p className="weather-error weather-search-inline-error">{searchState.error}</p> : null}

            {searchResults.length ? (
              <div className="weather-results">
                {searchResults.map((city) => (
                  <button key={city.id} type="button" className="weather-result" onClick={() => handleAddCity(city)}>
                    <strong>{city.name}</strong>
                    <span>
                      {city.country}
                      {city.admin1 ? `, ${city.admin1}` : ''}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </aside>
          <div className="weather-selected-period-banner">
            <span>{STEP_DEFINITIONS[selectedStep].label}</span>
          </div>
        </div>

        {cities.length ? (
          <div className="weather-grid">
            {cities.map((city) => (
              <WeatherTile
                key={city.id}
                city={city}
                weatherEntry={weatherByCityId[city.id]}
                selectedStep={selectedStep}
                now={now}
                onRemove={handleRemoveCity}
                isRefreshing={refreshingCityIds.includes(city.id)}
                errorMessage={cityErrors[city.id]}
                onDragStart={setDraggedCityId}
                onDropOnTile={handleTileDrop}
                onDragEnd={() => setDraggedCityId('')}
                isDragged={draggedCityId === city.id}
              />
            ))}
          </div>
        ) : (
          <div className="weather-empty">
            Start with a city search.
          </div>
        )}

        <div className="weather-slider-wrap">
          <div className="weather-slider-shell" style={{ '--slider-progress': sliderProgress }}>
            <button className="weather-slider-today" type="button" onClick={() => setSelectedStep(currentStep)}>
              Today
            </button>
            <div className="weather-slider-floating-label">
              <span>{STEP_DEFINITIONS[selectedStep].label}</span>
            </div>
            <input
              className="weather-slider"
              type="range"
              min="0"
              max="23"
              step="1"
              value={23 - selectedStep}
              onChange={(event) => setSelectedStep(23 - Number(event.target.value))}
            />
            <span className="weather-slider-current-marker" aria-hidden="true" />
            <div className="weather-slider-months">
              {MONTHS.map((month, index) => (
                <span key={month} className={index * 2 === selectedStep || index * 2 + 1 === selectedStep ? 'weather-slider-month-active' : ''}>
                  {month}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
