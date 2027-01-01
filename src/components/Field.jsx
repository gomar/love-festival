// Label, optional help, the control, and the error right below it. `id` ties them together.
export function Field({ id, label, help, error, errorClassName = 'text-erreur', children }) {
  return (
    <div className="flex scroll-mt-bar flex-col gap-md">
      <div>
        <label htmlFor={id} className="block text-label font-extrabold">{label}</label>
        {help && <p id={`${id}-help`}>{help}</p>}
      </div>
      {children}
      <p id={`${id}-error`} role="alert" className={`font-bold empty:hidden ${errorClassName}`}>{error}</p>
    </div>
  )
}
