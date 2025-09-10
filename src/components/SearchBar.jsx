import { useState, useEffect } from 'react'

function SearchBar({ initialQuery = '', onSearch, onUseLocation, isLoading }) {
  const [query, setQuery] = useState(initialQuery)

  useEffect(() => {
    setQuery(initialQuery)
  }, [initialQuery])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed || isLoading) return
    onSearch?.(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search city (e.g., London)"
        className="flex-1 rounded-md border border-slate-200 bg-white px-4 py-3 shadow-sm outline-none focus:ring-2 focus:ring-sky-400 transition-all duration-300"
      />
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-md bg-sky-500 px-5 py-3 font-medium text-white shadow-sm hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-60 transition-all duration-300"
        >
          {isLoading ? 'Searching…' : 'Search'}
        </button>
        <button
          type="button"
          onClick={onUseLocation}
          disabled={isLoading}
          className="rounded-md bg-slate-200 px-5 py-3 font-medium text-slate-900 shadow-sm hover:bg-slate-300 disabled:cursor-not-allowed disabled:opacity-60 transition-all duration-300"
        >
          Use My Location
        </button>
      </div>
    </form>
  )
}

export default SearchBar


