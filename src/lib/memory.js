// What the tab remembers until it is closed: where each page was scrolled, and the reply
// being written. Stays on the device, and survives a reload.
const KEY = 'lf-tab'
const load = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? {}
  } catch {
    return {}
  }
}
export const memory = { scroll: {}, reply: {}, ...load() }

const save = () => sessionStorage.setItem(KEY, JSON.stringify(memory))
addEventListener('pagehide', save)
document.addEventListener('visibilitychange', save) // phones can kill a hidden tab without a pagehide
