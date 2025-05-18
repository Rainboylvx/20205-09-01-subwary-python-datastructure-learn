import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import App from './App.vue'
import './styles/index.scss'
import { socketPlugin } from './plugins/socket'
import VueFullPage from './plugins/fullpage'

const app = createApp(App)

app.use(createPinia())
app.use(ElementPlus, {
  locale: zhCn,
})
app.use(socketPlugin, {
  connection: import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000',
  options: {
    autoConnect: false
  }
})
app.use(VueFullPage)

app.mount('#app') 