import axios from 'axios'
import router from '@/router'
import { Toast } from 'vant'
// 创建带固定IP端口的实例
const service = axios.create({
    baseURL: '/uusafe/mos/custom/rest/lnjt', // 写死服务端地址
    timeout: 10000
  })
  
  // 请求拦截器
  service.interceptors.request.use(
    config => {
      config.headers['Content-Type'] = 'application/json'
      const token = localStorage.getItem('authToken')
      if (token) {
        config.headers.Authorization = token
      }
      return config
    },
    error => {
      return Promise.reject(error)
    }
  )
  
  // 响应拦截器
  service.interceptors.response.use(
    response => {
      const payload = response.data
      if (payload && payload.code === -2) {
        localStorage.removeItem('authToken')
        Toast.fail('登录失效，请重新登录')
        router.replace('/login')
      }
      return payload
    },
    error => {
      return Promise.reject(error)
    }
  )
  
  export default service