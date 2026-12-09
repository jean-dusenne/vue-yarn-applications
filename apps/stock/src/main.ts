import '@mozaic-ds/vue/style.css'
import './assets/main.css'

import { mountApp } from 'shared'

import App from './App.vue'
import router from './router'
import { createAppI18n } from './i18n'

mountApp(App, [router, createAppI18n()])
