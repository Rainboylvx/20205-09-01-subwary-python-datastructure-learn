import { io } from 'socket.io-client'
import { ref } from 'vue'

console.log('正在初始化 socket.js 模块')

// 创建响应式的socket实例引用，方便在不同组件中共享
export const socket = ref(null)
// 连接状态标志
export const isConnected = ref(false)
// 存储认证token
export const token = ref('')

console.log('socket.js: 初始化状态 - socket:', socket.value, 'isConnected:', isConnected.value, 'token:', token.value)

/**
 * 设置Socket认证令牌
 * @param {string} newToken - 用户认证令牌
 */
export const setAuthToken = (newToken) => {
  console.log('socket.js: 设置认证令牌 - 旧token:', token.value, '新token:', newToken)
  token.value = newToken
}

/**
 * 建立socket连接
 * @returns {boolean} 连接是否成功
 */
export const connectSocket = () => {
  console.log('socket.js: 尝试建立连接 - 当前token:', token.value)
  
  // 检查token是否存在
  if (!token.value) {
    console.error('socket.js: 错误 - 未提供认证令牌，无法建立连接')
    return false
  }

  // 如果已经连接，则无需再次连接
  if (socket.value && socket.value.connected) {
    console.log('socket.js: 已经连接，无需重新连接 - socket状态:', socket.value.connected)
    return true
  }

  // 设置认证信息并连接
  console.log('socket.js: 设置认证信息并开始连接')
  if(token.value.includes("admin")){
    socket.value.auth = { isTeacher :'true'}
  }else{
    socket.value.auth = { token: token.value }
  }
  // socket.value.auth = { token: token.value ,isTeacher :'true'}
  socket.value.connect()
  console.log('socket.js: 连接请求已发送')
  return true
}

/**
 * 断开socket连接
 */
export const disconnectSocket = () => {
  console.log('socket.js: 尝试断开连接 - 当前连接状态:', isConnected.value)
  if (socket.value) {
    socket.value.disconnect()
    console.log('socket.js: 断开连接请求已发送')
  } else {
    console.log('socket.js: 无法断开连接 - socket不存在')
  }
}

/**
 * Vue插件：Socket.io集成
 * 提供全局Socket.io功能和响应式状态
 */
export const socketPlugin = {
  install: (app, { connection, options = {} }) => {
    console.log('socket.js: 开始安装Socket插件 - 连接地址:', connection, '选项:', options)
    
    // 初始化socket实例
    socket.value = io(connection, options)
    console.log('socket.js: Socket实例已创建')

    // 监听连接事件
    socket.value.on('connect', () => {
      console.log('socket.js: Socket已连接 - ID:', socket.value.id)
      isConnected.value = true
    })

    // 监听断开连接事件
    socket.value.on('disconnect', (reason) => {
      console.log('socket.js: Socket已断开连接 - 原因:', reason)
      isConnected.value = false
    })

    // 监听连接错误事件
    socket.value.on('connect_error', (err) => {
      console.error('socket.js: Socket连接错误:', err.message, '详情:', err)
      isConnected.value = false
    })

    // 监听重连尝试事件
    socket.value.on('reconnect_attempt', (attemptNumber) => {
      console.log('socket.js: 尝试重新连接 - 第', attemptNumber, '次尝试')
    })

    // 监听重连成功事件
    socket.value.on('reconnect', (attemptNumber) => {
      console.log('socket.js: 重新连接成功 - 尝试次数:', attemptNumber)
      isConnected.value = true
    })

    // 监听重连错误事件
    socket.value.on('reconnect_error', (err) => {
      console.error('socket.js: 重新连接错误:', err.message)
    })

    // 监听重连失败事件
    socket.value.on('reconnect_failed', () => {
      console.error('socket.js: 重新连接失败 - 已达到最大尝试次数')
    })

    // 监听ping事件
    socket.value.on('ping', () => {
      console.log('socket.js: 服务器ping')
    })
    
    // 监听pong事件
    socket.value.on('pong', (latency) => {
      console.log('socket.js: 服务器pong - 延迟:', latency, 'ms')
    })

    // 将Socket实例和方法提供给全局和组件
    console.log('socket.js: 注册全局Socket服务和方法')
    app.config.globalProperties.$socket = socket.value
    app.provide('socket', socket.value)
    app.provide('isConnected', isConnected)
    app.provide('connectSocket', connectSocket)
    app.provide('disconnectSocket', disconnectSocket)
    app.provide('setAuthToken', setAuthToken)
    console.log('socket.js: Socket插件安装完成')
  }
} 