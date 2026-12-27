import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import data from './data.json'
import * as constants from './constants.js'
import { highlight } from './highlight.js'
import { image } from './images.js'

const app = createApp(App)

// Register all components under their lowercase file name
const files = import.meta.glob('./components/*.vue', { eager: true, import: 'default' })
for (const path in files) {
  app.component(path.split('/').pop().split('.')[0].toLowerCase(), files[path])
}

// Available in all components
app.config.globalProperties.C = { ...constants, data }
app.config.globalProperties.highlight = highlight
app.config.globalProperties.image = image

app.use(router).mount('#root')
