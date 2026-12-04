import { createI18n } from 'vue-i18n'
import { messages } from './messages'

export function createAppI18n(locale = navigator.language.slice(0, 2)) {
  return createI18n({ legacy: false, locale, fallbackLocale: 'en', messages })
}
