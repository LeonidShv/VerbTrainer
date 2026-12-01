import { createI18n } from 'vue-i18n'
import type { I18n, I18nOptions } from 'vue-i18n'

import en from '@/shared/translations/en.json'
import ru from '@/shared/translations/ru.json'
import uk from '@/shared/translations/uk.json'
import de from '@/shared/translations/de.json'

export type MessageSchema = typeof en

const options: I18nOptions = {
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    ru,
    uk,
    de,
  },
}

const i18n: I18n = createI18n(options)

export default i18n
