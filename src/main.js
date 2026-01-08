import Vue from "vue";
import App from './App.vue'
import router from './router'
import NavBar from "@/components/NavBar";
import { Button, Form, Field, CellGroup, Toast } from 'vant'
Vue.config.productionTip = false
Vue.use(NavBar);
Vue.use(Button)
  .use(Form)
  .use(Field)
  .use(CellGroup)
  .use(Toast)

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')