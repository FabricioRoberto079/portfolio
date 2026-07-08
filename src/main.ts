import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './directives/reveal'
import i18n from './i18n'
import './assets/main.css'

const app = createApp(App)
app.use(i18n)
app.directive('reveal', vReveal)
app.mount('#app')

console.log(
  '%cFR%c Fabrício Roberto — Desenvolvedor Full Stack\n%cCurioso(a) pelo código? https://github.com/FabricioRoberto079/portfolio',
  'background: #8b7cf7; color: #0d0c14; font-weight: bold; padding: 2px 6px; border-radius: 4px;',
  'color: inherit; font-weight: 600;',
  'color: #8b7cf7;',
)
