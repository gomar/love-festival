import { surface } from '@/theme'

// One color block, full width, content centered. Every block of the site has the same margins.
// `pad` is only for the exceptions (a block that continues the one above, an image on the edge).
export function Band({ as: Tag = 'section', bg, pad = 'py-xl', gap = 'gap-md', children }) {
  return (
    <Tag style={surface(bg)} className="relative last:flex-1 last:pb-bar">
      <div className={`mx-auto flex max-w-2xl flex-col px-md ${gap} ${pad}`}>{children}</div>
    </Tag>
  )
}
