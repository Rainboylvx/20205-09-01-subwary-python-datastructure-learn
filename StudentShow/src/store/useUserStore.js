import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userApi } from '@/api'
import { socket } from '@/plugins/socket'
import { setAuthToken, connectSocket } from '@/plugins/socket'
import { fire } from '@/utils/confetti'
import { ElNotification } from 'element-plus'

console.log('StudentShow useUserStore.js: 初始化用户状态管理')

/**
 * 用户状态管理存储
 * 处理用户登录、获取信息和身份验证相关的状态管理
 */
export const useUserStore = defineStore('user', () => {
  // 状态定义
  const currentUser = ref(null)       // 当前登录用户信息
  const isLoggedIn = ref(false)       // 登录状态标志
  const loading = ref(false)          // 加载状态
  const error = ref(null)             // 错误信息
  const allUsers = ref([])            // 所有用户信息列表
  
  console.log('StudentShow useUserStore.js: 初始状态 - 登录状态:', isLoggedIn.value, '用户:', currentUser.value)
  
  // 计算属性：提供便捷访问用户属性的方式
  const userGroup = computed(() => currentUser.value?.group || null)  // 用户所属组
  const userName = computed(() => currentUser.value?.name || '')      // 用户名称
  const userAvatar = computed(() => currentUser.value?.avatar || '👤') // 用户头像
  
  // Actions：提供修改状态的方法
  
  /**
   * 初始化Socket监听器
   * 设置question:update事件的监听，用于更新用户信息（包括分数）
   */
  const initSocketListeners = () => {
    console.log('StudentShow useUserStore.js: 初始化Socket监听器')
    
    // 移除之前可能存在的监听器，避免重复
    //socket.off('question:update')
    
    // 添加question:update事件监听
    socket.value.on('question:update', () => {
      console.log('StudentShow useUserStore.js: 收到question:update事件，更新用户信息')
      // 重新获取当前用户信息以更新分数
      fetchCurrentUser()
      // 同时获取所有用户信息以更新所有用户分数
      fetchAllUsers()
    })
    
    console.log('StudentShow useUserStore.js: Socket监听器初始化完成')
  }
  
  /**
   * 获取所有用户信息
   * 用于更新得分排行等功能
   * @returns {Promise<boolean>} 是否成功获取所有用户信息
   */
  const fetchAllUsers = async () => {
    try {
      console.log('StudentShow useUserStore.js: 开始获取所有用户信息')
      loading.value = true
      
      // 调用API获取所有用户信息
      const users = await userApi.getAllUsers()
      console.log('StudentShow useUserStore.js: 获取所有用户信息成功，用户数量:', users.length)
      
      // 更新状态
      allUsers.value = users
      
      loading.value = false
      return true
    } catch (err) {
      loading.value = false
      error.value = err.response?.data?.message || '获取所有用户信息失败'
      console.error('StudentShow useUserStore.js: 获取所有用户信息失败:', error.value, err)
      return false
    }
  }
  
  /**
   * 用户登录或注册
   * @param {Object} userData - 包含用户名、组和头像的对象
   * @returns {Promise<boolean>} 登录是否成功
   */
  const login = async (userData) => {
    try {
      console.log('StudentShow useUserStore.js: 开始登录/注册流程，用户数据:', userData)
      loading.value = true
      error.value = null
      // 调用API进行登录/注册
      const response = await userApi.login(userData)
      console.log('StudentShow useUserStore.js: 登录/注册成功，响应:', response)
      console.log('StudentShow useUserStore.js: 登录/注册成功，用户信息:', response.user)
      
      // 保存令牌到localStorage，用于持久化会话
      localStorage.setItem('token', response.token)
      console.log('StudentShow useUserStore.js: 令牌已保存到本地存储')
      
      // 设置Socket认证令牌并连接，用于实时通信
      console.log('StudentShow useUserStore.js: 设置Socket认证令牌')
      setAuthToken(response.token)
      console.log('StudentShow useUserStore.js: 尝试建立Socket连接')
      connectSocket()
      
      // 更新用户信息和登录状态
      console.log('StudentShow useUserStore.js: 用户状态已更新 - 登录状态:', isLoggedIn.value, '用户ID:', response.user.id)
      currentUser.value = response.user
      isLoggedIn.value = true
      
      
      // 获取所有用户信息
      await fetchAllUsers()
      
      loading.value = false
      return true
    } catch (err) {
      loading.value = false
      // 设置错误信息，优先使用服务器返回的错误消息
      error.value = err.response?.data?.message || '登录失败，请重试'
      console.error('StudentShow useUserStore.js: 登录/注册失败:', error.value, err)
      return false
    }
  }
  
  /**
   * 获取当前用户信息
   * 用于页面刷新后恢复用户状态
   * @returns {Promise<boolean>} 是否成功获取用户信息
   */
  const fetchCurrentUser = async () => {
    try {
      console.log('StudentShow useUserStore.js: 开始获取当前用户信息')
      loading.value = true
      error.value = null
      
      // 从localStorage获取令牌
      const token = localStorage.getItem('token')
      console.log('StudentShow useUserStore.js: 本地存储的令牌:', token ? '已存在' : '不存在')
      
      if (!token) {
        loading.value = false
        console.log('StudentShow useUserStore.js: 无令牌，无法获取用户信息')
        return false
      }
      
      // 获取用户信息
      console.log('StudentShow useUserStore.js: 使用令牌请求用户信息')
      const user = await userApi.getCurrentUser()
      console.log('StudentShow useUserStore.js: 获取用户信息成功:', user)
      
      // 检查分数是否增加
      if (currentUser.value && user.score > currentUser.value.score) {
        console.log('StudentShow useUserStore.js: 用户分数增加,触发彩带效果')
        ElNotification({
          title: '恭喜你',
          message: '你的分数增加了',
          type: 'success'
        })
        // 使用 canvas-confetti
        fire();
      }


      currentUser.value = user
      isLoggedIn.value = true
      console.log('StudentShow useUserStore.js: 用户状态已更新 - 登录状态:', isLoggedIn.value, '用户ID:', user._id)
      
      // 设置Socket认证令牌并连接
      console.log('StudentShow useUserStore.js: 设置Socket认证令牌')
      setAuthToken(token)
      console.log('StudentShow useUserStore.js: 尝试建立Socket连接')
      connectSocket()
      
      loading.value = false
      return true
    } catch (err) {
      loading.value = false
      error.value = err.response?.data?.message || '获取用户信息失败'
      console.error('StudentShow useUserStore.js: 获取用户信息失败:', error.value, err)
      
      // 清除无效的令牌
      console.log('StudentShow useUserStore.js: 清除无效的令牌')
      localStorage.removeItem('token')
      return false
    }
  }
  
  /**
   * 用户退出登录
   * 清除用户状态和本地存储的令牌
   */
  const logout = () => {
    console.log('StudentShow useUserStore.js: 开始退出登录流程')
    localStorage.removeItem('token')
    currentUser.value = null
    isLoggedIn.value = false
    allUsers.value = []
    console.log('StudentShow useUserStore.js: 已退出登录，用户状态已清除')
  }
  
  // 返回状态和方法，供组件使用
  return {
    // 状态
    currentUser,
    isLoggedIn,
    loading,
    error,
    allUsers,
    
    // 计算属性
    userGroup,
    userName,
    userAvatar,
    
    // Actions
    login,
    fetchCurrentUser,
    fetchAllUsers,
    logout,
    initSocketListeners
  }
}) 