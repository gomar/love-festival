import { Pill } from '@/components/Pill'

const icsText = (s) => s.replace(/[\\;,]/g, '\\$&')

// The event as a calendar file, built on the fly from the (private) content.
export function calendarHref({ title, location, start, end }, lang) {
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Love Festival//FR', 'BEGIN:VEVENT',
    `UID:${start}@love-festival`, `DTSTAMP:${start}`, `DTSTART:${start}`, `DTEND:${end}`,
    `SUMMARY:${icsText(title[lang])}`, `LOCATION:${icsText(location[lang])}`,
    'END:VEVENT', 'END:VCALENDAR', '',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}

// A link from the content: "#page", "#page/question", "https://…", "contact" or "calendar".
// An empty destination is a placeholder: shown, but not clickable.
export function Action({ action, lang, content }) {
  const calendar = action.to === 'calendar'
  const href = calendar ? calendarHref(content.event, lang) : action.to === 'contact' ? content.contact : action.to
  return (
    <Pill
      href={href || undefined}
      aria-disabled={href ? undefined : true}
      {...(calendar && { download: 'love-festival.ics' })}
      {...(href?.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
    >
      {action.label[lang]}
    </Pill>
  )
}
