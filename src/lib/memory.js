// What the tab remembers for each step of the visit (see useRoute): how far it was scrolled, the
// questions left open, and the reply being written. Stays on the device, until the tab is closed.
const KEY = 'lf-tab'
const load = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? {}
  } catch {
    return {}
  }
}
export const memory = { scroll: {}, faq: {}, reply: {}, ...load() }

const save = () => sessionStorage.setItem(KEY, JSON.stringify(memory))
addEventListener('pagehide', save)
document.addEventListener('visibilitychange', save) // phones can kill a hidden tab without a pagehide
