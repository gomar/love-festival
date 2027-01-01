import { PageLink } from '@/components/PageLink'
import { Pill } from '@/components/Pill'
import { Airbnb, Calendar, GoogleMaps, Waze } from '@/components/icons'

const ICONS = { calendar: Calendar, waze: Waze, maps: GoogleMaps, airbnb: Airbnb }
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

// Android has no reliable app for calendar files: open Google Calendar there, ready to save.
// Everywhere else (iPhone, Mac, Windows) the file opens the guest's own calendar.
const ANDROID = /Android/i.test(navigator.userAgent)
export function googleCalendarHref({ title, location, start, end }, lang) {
  const q = new URLSearchParams({ action: 'TEMPLATE', text: title[lang], dates: `${start}/${end}`, location: location[lang] })
  return `https://calendar.google.com/calendar/render?${q}`
}

// The destination picks the shape. "#page" or "#page/question" is a link, the rest is a button:
// "https://…" or "calendar". An empty destination is a placeholder: shown, but not clickable.
export function Action({ action, lang, content, big, stretch }) {
  const { to, icon, label } = action
  if (to.startsWith('#')) return <PageLink href={to} big={big} stretch={stretch}>{label[lang]}</PageLink>

  const calendar = to === 'calendar'
  const file = calendar && !ANDROID
  return (
    <Pill
      href={(calendar ? (file ? calendarHref : googleCalendarHref)(content.event, lang) : to) || undefined}
      aria-disabled={to ? undefined : true}
      icon={ICONS[calendar ? 'calendar' : icon]}
      {...(file ? { download: 'love-festival.ics' } : to && { target: '_blank', rel: 'noreferrer' })}
    >
      {label[lang]}
    </Pill>
  )
}
