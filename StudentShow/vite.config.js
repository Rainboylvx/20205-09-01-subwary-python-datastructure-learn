import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import Markdown from 'vite-plugin-md'
import fs from 'fs'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  // 加载环境变量，第三个参数 '' 表示加载所有环境变量，包括没有前缀的
  const env = loadEnv(mode, process.cwd(), '')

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
  console.log('加载的环境变量:', env)
  
  console.log('VITE_API_BASE_URL:', env.VITE_API_BASE_URL)
  return {
    plugins: [        
      vue({
        include: [/\.vue$/, /\.md$/], // <--
      }),
      Markdown(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
    build: {
      sourcemap: true, // Enable source maps
      // Other build options if needed
  },
    server: {
      sourcemap: true,
      port: parseInt(env.VITE_DEV_SERVER_PORT || '5173'),
      host: '0.0.0.0', // 允许局域网访问
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL || 'http://localhost:5000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
        '/socket.io': {
          target: env.VITE_SOCKET_URL || 'http://localhost:5000',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path
        },
      },
      cors: true,
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: command === 'serve', // 仅在开发模式下生成sourcemap
      reportCompressedSize: false, // 禁用报告压缩大小，提高构建性能
      chunkSizeWarningLimit: 1000, // 调整块大小警告限制
    }
  }
}) 
