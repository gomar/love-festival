// GitHub Pages is static — no server/edge, so no geo detection.
// navigator.language is the native client-side equivalent; footer toggle overrides; localStorage persists.
const KEY = 'lf-lang'
export const LANGS = ['en', 'fr']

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
    help: 'The password is in our message.',
    passphrase: 'Password',
    enter: "Let's go",
    wrong: "That's not the one. Maybe copy and paste it from our message?",
    lost: "Lost it? Reply to our message, we'll send it again.",
    menu: 'Menu',
    close: 'Close',
    footer: 'Made with love',
  },
  fr: {
    hello: 'Coucou !',
    help: 'Le mot de passe est dans notre message.',
    passphrase: 'Mot de passe',
    enter: "Let's go",
    wrong: "Ce n'est pas le bon. Un petit copier-coller depuis notre message ?",
    lost: 'Perdu ? Répondez à notre message, on vous le renvoie.',
    menu: 'Menu',
    close: 'Fermer',
    footer: 'Fait avec love',
  },
}
