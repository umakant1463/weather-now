const codeToInfo = (code) => {
  // Based on Open-Meteo weather codes
  const map = {
    0: { text: 'Clear sky', emoji: '☀️' },
    1: { text: 'Mainly clear', emoji: '🌤️' },
    2: { text: 'Partly cloudy', emoji: '⛅' },
    3: { text: 'Overcast', emoji: '☁️' },
    45: { text: 'Fog', emoji: '🌫️' },
    48: { text: 'Depositing rime fog', emoji: '🌫️' },
    51: { text: 'Light drizzle', emoji: '🌦️' },
    53: { text: 'Moderate drizzle', emoji: '🌦️' },
    55: { text: 'Dense drizzle', emoji: '🌦️' },
    56: { text: 'Light freezing drizzle', emoji: '🌧️' },
    57: { text: 'Dense freezing drizzle', emoji: '🌧️' },
    61: { text: 'Slight rain', emoji: '🌧️' },
    63: { text: 'Moderate rain', emoji: '🌧️' },
    65: { text: 'Heavy rain', emoji: '🌧️' },
    66: { text: 'Light freezing rain', emoji: '🌧️' },
    67: { text: 'Heavy freezing rain', emoji: '🌧️' },
    71: { text: 'Slight snow fall', emoji: '🌨️' },
    73: { text: 'Moderate snow fall', emoji: '🌨️' },
    75: { text: 'Heavy snow fall', emoji: '❄️' },
    77: { text: 'Snow grains', emoji: '🌨️' },
    80: { text: 'Rain showers', emoji: '🌦️' },
    81: { text: 'Moderate rain showers', emoji: '🌦️' },
    82: { text: 'Violent rain showers', emoji: '🌧️' },
    85: { text: 'Slight snow showers', emoji: '🌨️' },
    86: { text: 'Heavy snow showers', emoji: '❄️' },
    95: { text: 'Thunderstorm', emoji: '⛈️' },
    96: { text: 'Thunderstorm with slight hail', emoji: '⛈️' },
    99: { text: 'Thunderstorm with heavy hail', emoji: '⛈️' },
  }
  return map[code] || { text: 'Unknown', emoji: '❔' }
}

const degToCompass = (deg) => {
  if (deg == null || isNaN(deg)) return 'N/A'
  const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW']
  return dirs[Math.round((deg % 360) / 22.5) % 16]
}

function WeatherCard({ cityLabel, weather, unit, onToggleUnit, lastUpdated }) {
  if (!weather) return null
  const info = codeToInfo(weather.weathercode)
  const isC = unit === 'C'
  const temp = isC ? weather.temperature : (weather.temperature * 9) / 5 + 32
  const wind = isC ? weather.windspeed : weather.windspeed * 0.621371
  const windUnit = isC ? 'km/h' : 'mph'
  const compass = degToCompass(weather.winddirection)

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{cityLabel}</h2>
          <p className="text-sm text-slate-500">Last updated: {lastUpdated}</p>
        </div>
        <button
          onClick={onToggleUnit}
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-black transition-all duration-300"
        >
          Toggle °C/°F
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="col-span-1 flex items-center gap-4">
          <div className="text-6xl">{info.emoji}</div>
          <div>
            <div className="text-5xl font-bold text-slate-900">
              {Math.round(temp)}°{isC ? 'C' : 'F'}
            </div>
            <div className="text-base text-slate-600">{info.text}</div>
          </div>
        </div>

        <div className="col-span-1">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-sm text-slate-500">Wind</div>
            <div className="mt-1 text-lg font-medium text-slate-900">
              {Math.round(wind)} {windUnit} {compass}
            </div>
          </div>
        </div>

        <div className="col-span-1">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-sm text-slate-500">Direction</div>
            <div className="mt-1 text-lg font-medium text-slate-900">
              {weather.winddirection}° ({compass})
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard


