import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeBox from './views/login.vue'
import UserView from './views/user.vue'
import homeVue from './views/home.vue'
import deviceVue from './views/device.vue'

Vue.use(VueRouter)

const routes = [
    {
        path: '/',
        redirect: '/login'
      },
      {
        path: '/login',
        name: 'HomeBox',
        component: HomeBox,
        meta: {
          title: '登录页面',
          requiresAuth: false // 标记是否需要认证
        }
      },
      {
        path: '/user',
        name: 'UserView',
        component: UserView
      },
      {
        path: '/home',
        name: 'homeVue',
        component: homeVue
      },
      {
        path: '/device',
        name: 'deviceVue',
        component: deviceVue
      }
  ]
  
  const router = new VueRouter({
    mode: 'history',
    routes
  })
  
  export default router
  
