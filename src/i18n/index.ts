import { createI18n } from 'vue-i18n'
import en from './languages/en.json'
import ptBr from './languages/pt-br.json'

const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('locale') || 'pt-BR',
  fallbackLocale: 'en',
  messages: {
    'pt-BR': ptBr,
    en,
  },
})

export default i18n
