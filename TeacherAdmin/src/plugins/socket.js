import { io } from 'socket.io-client'
import { ref } from 'vue'
import { ElNotification } from 'element-plus'

console.log('TeacherAdmin socket.js: 正在初始化 socket.js 模块')

export const socket = ref(null)
export const isConnected = ref(false)
export const token = ref('')

console.log('TeacherAdmin socket.js: 初始化状态 - socket:', socket.value, 'isConnected:', isConnected.value, 'token:', token.value)

export const setAuthToken = (newToken) => {
  console.log('TeacherAdmin socket.js: 设置认证令牌 - 旧token:', token.value, '新token:', newToken)
  token.value = newToken
}

export const connectSocket = () => {
  console.log('TeacherAdmin socket.js: 尝试建立连接')
  // 教师端不需要token验证
  socket.value.auth = { 
    token: token.value, 
    isTeacher: 'true'  // 添加教师标识
  }
  console.log('TeacherAdmin socket.js: 设置教师认证信息', socket.value.auth)
  socket.value.connect()
  console.log('TeacherAdmin socket.js: 连接请求已发送')
  return true
}

export const disconnectSocket = () => {
  console.log('TeacherAdmin socket.js: 尝试断开连接 - 当前连接状态:', isConnected.value)
  if (socket.value) {
    socket.value.disconnect()
    console.log('TeacherAdmin socket.js: 断开连接请求已发送')
  } else {
    console.log('TeacherAdmin socket.js: 无法断开连接 - socket不存在')
  }
}

export const socketPlugin = {
  install: (app, { connection, options = {} }) => {
    console.log('TeacherAdmin socket.js: 开始安装Socket插件 - 连接地址:', connection, '选项:', options)
    
    socket.value = io(connection, options)
    console.log('TeacherAdmin socket.js: Socket实例已创建')
    
    // 初始设置教师标识
    socket.value.auth = { isTeacher: 'true' }
    console.log('TeacherAdmin socket.js: 初始教师认证信息已设置', socket.value.auth)

    socket.value.on('connect', () => {
      console.log('TeacherAdmin socket.js: Socket已连接 - ID:', socket.value.id)
      isConnected.value = true
    })

    socket.value.on('disconnect', (reason) => {
      console.log('TeacherAdmin socket.js: Socket已断开连接 - 原因:', reason)
      isConnected.value = false
    })

    socket.value.on('connect_error', (err) => {
      console.error('TeacherAdmin socket.js: Socket连接错误:', err.message, '详情:', err)
      isConnected.value = false
    })
    
    // 监听阶段变更事件
    socket.value.on('stage:changed', (data) => {

      ElNotification({
        title: '阶段已更新',
        message: `所有学生已进入阶段 ${data.stage}`,
        type: 'success'
      })
      console.log('TeacherAdmin socket.js: 收到阶段变更事件', data)
    })
    
    // 监听阶段错误事件
    socket.value.on('stage:error', (error) => {
      console.error('TeacherAdmin socket.js: 阶段操作错误:', error)
    })
    
    // 监听重连尝试事件
    socket.value.on('reconnect_attempt', (attemptNumber) => {
      console.log('TeacherAdmin socket.js: 尝试重新连接 - 第', attemptNumber, '次尝试')
    })

    // 监听重连成功事件
    socket.value.on('reconnect', (attemptNumber) => {
      console.log('TeacherAdmin socket.js: 重新连接成功 - 尝试次数:', attemptNumber)
      isConnected.value = true
    })

    // 监听重连错误事件
    socket.value.on('reconnect_error', (err) => {
      console.error('TeacherAdmin socket.js: 重新连接错误:', err.message)
    })

    console.log('TeacherAdmin socket.js: 注册全局Socket服务和方法')
    app.config.globalProperties.$socket = socket.value
    app.provide('socket', socket.value)
    app.provide('isConnected', isConnected)
    app.provide('connectSocket', connectSocket)
    app.provide('disconnectSocket', disconnectSocket)
    app.provide('setAuthToken', setAuthToken)
    console.log('TeacherAdmin socket.js: Socket插件安装完成')
  }
} 