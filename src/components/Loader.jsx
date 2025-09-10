function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="relative mr-3 h-8 w-8">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-slate-300 border-t-sky-500" />
      </div>
      <span className="text-slate-700">{label}</span>
    </div>
  )
}

export default Loader


