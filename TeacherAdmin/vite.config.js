import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import fs from 'fs'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  console.log('当前模式:', mode)
  console.log('当前工作目录:', process.cwd())
  
  // 检查环境变量文件是否存在
  const envFiles = [
    '.env',
    '.env.local',
    `.env.${mode}`,
    `.env.${mode}.local`
  ]
  
  console.log('环境变量文件检查:')
  envFiles.forEach(file => {
    const exists = fs.existsSync(resolve(process.cwd(), file))
    console.log(`- ${file}: ${exists ? '存在' : '不存在'}`)
  })
  
  // 加载环境变量
  const env = loadEnv(mode, process.cwd())
  console.log('加载的环境变量:', env)
  
  console.log('VITE_API_BASE_URL:', env.VITE_API_BASE_URL)
  const config = {
    plugins: [
      vue(),
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
    server: {
      port: parseInt(env.VITE_DEV_SERVER_PORT || '5178'),
      cors: true,
      host: '0.0.0.0', // 允许局域网访问
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL?.replace(/\/api$/, '') || 'http://localhost:5000',
          changeOrigin: true,
          // rewrite: (path) => path.replace(/^\/api/, '/api'),
        },
        '/socket.io': {
          target: env.VITE_SOCKET_URL || 'http://localhost:5000',
          changeOrigin: true,
          ws: true,
          // rewrite: (path) => path
        },
      },
    },
  }
  // console.log('config:', JSON.stringify(config,null,2))
  return config
}) 