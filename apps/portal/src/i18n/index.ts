import { createI18n } from 'vue-i18n'
import { messages as stockMessages } from 'stock/messages'
import { messages as refillMessages } from 'refill/messages'
import en from './en.json'
import fr from './fr.json'

export function createAppI18n(locale = navigator.language.slice(0, 2)) {
  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'en',
    messages: {
      en: { ...en, ...stockMessages.en, ...refillMessages.en },
      fr: { ...fr, ...stockMessages.fr, ...refillMessages.fr },
    },
  })
}
