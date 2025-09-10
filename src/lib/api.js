const GEOCODE_BASE = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER_BASE = 'https://api.open-meteo.com/v1/forecast'

export async function geocodeCity(cityName) {
  const url = `${GEOCODE_BASE}?name=${encodeURIComponent(cityName)}&count=1`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Network error while geocoding')
  const data = await res.json()
  if (!data.results || data.results.length === 0) {
    const err = new Error('City not found')
    err.code = 'CITY_NOT_FOUND'
    throw err
  }
  const r = data.results[0]
  return {
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
  }
}

export async function fetchCurrentWeather(lat, lon) {
  const url = `${WEATHER_BASE}?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Network error while fetching weather')
  const data = await res.json()
  if (!data.current_weather) throw new Error('Weather unavailable')
  return data.current_weather
}


