import Vue from 'vue'
import Router from 'vue-router'
import Home from './views/Home.vue'
import TechTreeContainer from './views/TechTreeContainer.vue'
import TechTree from './views/TechTree.vue'
import TechTreeTab from './components/TechTreeTab.vue'

Vue.use(Router)

export default new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/about',
      name: 'about',
      redirect: 'about/greek',
      // route level code-splitting
      // this generates a separate chunk (about.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: TechTreeContainer,
      children: [
        {
          path: 'greek',
          name: 'greek',
          props: {civ: 'greek'},
          redirect: 'greek/military',
          component: TechTree,
          children: [
            {path: 'military', name: 'military', component: TechTreeTab, props: {civ: 'greek', tab: 'military'}},
            {path: 'economy', name: 'economy', component: TechTreeTab, props: {civ: 'greek', tab: 'economy'}},
            {path: 'utility', name: 'utility', component: TechTreeTab, props: {civ: 'greek', tab: 'utility'}},
          ]
        }
      ]
    }
  ]
})
