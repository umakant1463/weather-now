import { useEffect, useMemo, useState } from 'react'
import './index.css'
import SearchBar from './components/SearchBar.jsx'
import WeatherCard from './components/WeatherCard.jsx'
import Loader from './components/Loader.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'
import { geocodeCity, fetchCurrentWeather } from './lib/api.js'

function App() {
  const [query, setQuery] = useState('')
  const [unit, setUnit] = useState('C') // 'C' | 'F'
  const [city, setCity] = useState(null) // {name,country,admin1,latitude,longitude}
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState('')

  useEffect(() => {
    document.title = 'Weather Now'
    const saved = localStorage.getItem('weatherNow:lastCity')
    if (saved) {
      const parsed = JSON.parse(saved)
      setQuery(parsed.name)
      handleSearch(parsed.name)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const cityLabel = useMemo(() => {
    if (!city) return ''
    const parts = [city.name]
    if (city.admin1) parts.push(city.admin1)
    if (city.country) parts.push(city.country)
    return parts.join(', ')
  }, [city])

  const handleSearch = async (q) => {
    try {
      setLoading(true)
      setError('')
      const place = await geocodeCity(q)
      setCity(place)
      localStorage.setItem('weatherNow:lastCity', JSON.stringify(place))
      const cw = await fetchCurrentWeather(place.latitude, place.longitude)
      setWeather(cw)
      setLastUpdated(new Date().toLocaleString())
    } catch (err) {
      if (err.code === 'CITY_NOT_FOUND') setError('City not found. Try another search.')
      else setError('Network error. Please try again.')
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }
    setLoading(true)
    setError('')
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude, longitude } = pos.coords
        const cw = await fetchCurrentWeather(latitude, longitude)
        setWeather(cw)
        setLastUpdated(new Date().toLocaleString())
        setCity({ name: 'My Location', country: '', admin1: '', latitude, longitude })
        localStorage.removeItem('weatherNow:lastCity')
      } catch (err) {
        setError('Network error. Please try again.')
      } finally {
        setLoading(false)
      }
    }, (geoErr) => {
      setLoading(false)
      setError(geoErr.message || 'Unable to get your location.')
    })
  }

  const toggleUnit = () => setUnit((u) => (u === 'C' ? 'F' : 'C'))

  const backgroundClasses = useMemo(() => {
    if (!weather) return 'bg-gradient-to-br from-slate-100 to-sky-100'
    const code = weather.weathercode
    const isSnow = [71,73,75,77,85,86].includes(code)
    const isRain = [51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code)
    const isCloudy = [2,3,45,48].includes(code)
    const isSunny = [0,1].includes(code)
    if (isSnow) return 'bg-gradient-to-br from-slate-100 to-sky-100'
    if (isRain) return 'bg-gradient-to-br from-blue-200 to-blue-400'
    if (isCloudy) return 'bg-gradient-to-br from-slate-200 to-slate-400'
    if (isSunny) return 'bg-gradient-to-br from-sky-100 to-sky-200'
    return 'bg-gradient-to-br from-slate-100 to-sky-100'
  }, [weather])

  return (
    <div className={`min-h-screen ${backgroundClasses} transition-all duration-300`}>
      <div className="mx-auto max-w-lg px-4 py-10">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">🌦️ Weather Now</h1>
        <SearchBar
          initialQuery={query}
          onSearch={handleSearch}
          onUseLocation={handleUseLocation}
          isLoading={loading}
        />

        <div className="mt-6">
          {error && <ErrorMessage message={error} />}
          {loading && <Loader label="Fetching weather..." />}
          {!loading && weather && (
            <WeatherCard
              cityLabel={cityLabel}
              weather={weather}
              unit={unit}
              onToggleUnit={toggleUnit}
              lastUpdated={lastUpdated}
            />
          )}
        </div>

        {!loading && !weather && !error && (
          <p className="mt-8 text-center text-slate-600">
            Search for a city or use your location to see the weather.
          </p>
        )}
      </div>
    </div>
  )
}

export default App
