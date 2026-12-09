import { createApp, type Component, type Plugin } from 'vue'
import { createPinia } from 'pinia'

// Common bootstrap: Pinia first, then the app's own plugins (router, i18n, ...).
export function mountApp(root: Component, plugins: Plugin[], selector = '#app') {
  const app = createApp(root)
  app.use(createPinia())
  plugins.forEach((plugin) => app.use(plugin))
  app.mount(selector)
  return app
}
