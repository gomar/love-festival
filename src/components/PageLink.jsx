import { Go } from '@/components/icons'

// We change page inside the site: underlined text and an oblique arrow, never a frame.
// `stretch`: the whole block around it is clickable (the nearest `relative` parent).
export function PageLink({ big, stretch, children, ...props }) {
  return (
    <a
      {...props}
      className={`flex w-fit items-center gap-sm font-extrabold after:absolute ${big ? 'text-title' : 'text-label'} ${stretch ? 'after:inset-0' : 'relative after:-inset-sm'}`}
    >
      <span className="underline decoration-2 underline-offset-4">{children}</span>
      <Go size={big ? 28 : 22} />
    </a>
  )
}
