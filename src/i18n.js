// GitHub Pages is static — no server/edge, so no geo detection.
// navigator.language is the native client-side equivalent; footer toggle overrides; localStorage persists.
const KEY = 'lf-lang'
export const LANGS = ['fr', 'en']

export function initialLang() {
  const saved = localStorage.getItem(KEY)
  if (saved && LANGS.includes(saved)) return saved
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase()
  return LANGS.includes(nav) ? nav : 'en'
}

export function saveLang(lang) {
  localStorage.setItem(KEY, lang)
}

// UI chrome strings: public, they ship in the open bundle. Everything else lives in the encrypted content.
export const UI = {
  en: {
    hello: 'Hey there!',
    passphrase: 'Password',
    enter: 'Enter',
    wrong: 'Oh no, that’s not the right password. Check our message or just ask us.',
    menu: 'Menu',
    back: 'Back',
    close: 'Close',
    photos: 'Photos of the place',
    photo: 'Photo',
    pause: 'Pause',
    play: 'Play',
    less: 'One less',
    more: 'One more',
    footer: 'Made with',
    top: 'Back to top',
    pages: 'Other pages',
    prev: 'Previous page:',
    next: 'Next page:',
  },
  fr: {
    hello: 'Coucou !',
    passphrase: 'Mot de passe',
    enter: 'Entrer',
    wrong: 'Oh non, c’est pas le bon mot de passe. Vérifie notre message ou demande‑le‑nous.',
    menu: 'Menu',
    back: 'Retour',
    close: 'Fermer',
    photos: 'Photos du lieu',
    photo: 'Photo',
    pause: 'Mettre en pause',
    play: 'Reprendre',
    less: 'Un de moins',
    more: 'Un de plus',
    footer: 'Fait avec',
    top: 'Retour en haut',
    pages: 'Autres pages',
    prev: 'Page précédente :',
    next: 'Page suivante :',
  },
}
