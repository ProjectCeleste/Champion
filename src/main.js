import Vue from 'vue'
import App from './App.vue'
import router from './router'
require('./sass/app.scss')

const C = require('./constants.js')
Vue.config.productionTip = false

// Load all components
const files = require.context('./', true, /\.vue$/i)
files.keys().map(key => Vue.component(key.split('/').pop().split('.')[0].toLowerCase(), files(key).default))

// Global constants
// 'C' is a short name and doesn't conflict with
// the standard "constants"
Vue.mixin({
    data: function() {
        return {
            C: C
        }
    }
})

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
