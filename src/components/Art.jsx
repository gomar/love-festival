// Placeholder for an illustration. Swap the inside for an <img> when it's ready.
export function Art({ label = 'Illustration', className = 'h-72' }) {
  return (
    <div aria-hidden="true" className={`art grid place-items-center ${className}`}>
      <span className="bg-creme text-nuit px-3 py-1">{label}</span>
    </div>
  )
}
