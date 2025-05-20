import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import App from './App.vue'
import router from './router'
import './styles/index.scss'
import { socketPlugin } from './plugins/socket'
import VueFullPage from './plugins/fullpage'

console.log('StudentShow main.js: 应用初始化开始')
console.log('StudentShow main.js: 环境变量 VITE_SOCKET_URL:', import.meta.env.VITE_SOCKET_URL)
console.log('StudentShow main.js: 环境变量 VITE_API_URL:', import.meta.env.VITE_API_URL)
console.log('StudentShow main.js: 环境变量 MODE:', import.meta.env.MODE)

// 创建Vue应用实例
const app = createApp(App)
console.log('StudentShow main.js: Vue应用实例已创建')

// 使用Pinia进行状态管理
app.use(createPinia())
console.log('StudentShow main.js: Pinia状态管理已注册')

// 配置路由
app.use(router)
console.log('StudentShow main.js: 路由已配置')

// 配置Element Plus组件库，使用中文语言包
app.use(ElementPlus, {
  locale: zhCn,
})
console.log('StudentShow main.js: Element Plus已配置')

// 配置Socket.io插件，用于实时通信
app.use(socketPlugin, {
  // 使用环境变量中的Socket服务器地址，或默认使用localhost
  connection: import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000',
  options: {
    // 默认不自动连接，由用户登录后手动触发连接
    autoConnect: false
  }
})
console.log('StudentShow main.js: Socket.io插件已配置')

// 配置全屏滚动插件
//app.use(VueFullPage)
console.log('StudentShow main.js: 全屏滚动插件已配置')

// 挂载应用到DOM
app.mount('#app')
console.log('StudentShow main.js: 应用已挂载到DOM') 