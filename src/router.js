import { createRouter, createWebHistory } from 'vue-router'
import TechTreeContainer from './views/TechTreeContainer.vue'
import TechTreeTab from './components/TechTreeTab.vue'
import { civs, hiddenCivs, tabs } from './constants.js'

const routes = Object.keys(civs)
    .filter(civ => !hiddenCivs.includes(civ))
    .map(civ => ({
        path: civ,
        name: civ,
        props: { civ },
        redirect: `/${civ}/military`,
        component: () => import('./views/TechTree.vue'),
        children: Object.keys(tabs).map(tab => ({
            path: tab,
            name: `${civ}.${tab}`,
            component: TechTreeTab,
            props: { civ, tab }
        }))
    }))

export default createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            redirect: '/greek',
            component: TechTreeContainer,
            children: routes
        }
    ]
})
