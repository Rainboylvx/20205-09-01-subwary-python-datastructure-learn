import { defineStore } from 'pinia'
import { ref } from 'vue'
import { stageApi } from '@/api'
import { socket } from '@/plugins/socket'
import { ElMessage, ElNotification  } from 'element-plus'
import { useUserStore } from '@/store/useUserStore'

// const userStore = useUserStore()
console.log('StudentShow useStageStore.js: 初始化阶段状态管理')

/**
 * 阶段控制状态管理存储
 * 管理应用当前处于哪个教学阶段，以及抢答功能的状态
 */
export const useStageStore = defineStore('stage', () => {
  // 状态定义
  const currentStage = ref(1)  // 当前教学阶段，默认为阶段一
  const loading = ref(false)   // 加载状态
  const error = ref(null)      // 错误信息
  const buzzerActive = ref(false) // 抢答按钮是否可用
  const hasWon = ref(false)    // 是否已经抢答成功
  
  console.log('StudentShow useStageStore.js: 初始状态 - 阶段:', currentStage.value, '抢答按钮:', buzzerActive.value, '抢答结果:', hasWon.value)
  
  /**
   * 获取当前教学阶段
   * 从服务器获取最新的阶段信息
   */
  const fetchCurrentStage = async () => {
    try {
      console.log('StudentShow useStageStore.js: 开始获取当前阶段')
      loading.value = true
      error.value = null
      
      // 调用API获取当前阶段
      const response = await stageApi.getCurrentStage()
      console.log('StudentShow useStageStore.js: 获取阶段响应:', response)
      
      currentStage.value = response.currentStage
      console.log('StudentShow useStageStore.js: 当前阶段已更新为:', currentStage.value)
      
      loading.value = false
    } catch (err) {
      loading.value = false
      error.value = err.response?.data?.message || '获取当前阶段失败'
      console.error('StudentShow useStageStore.js: 获取阶段失败:', error.value, err)
    }
  }
  
  /**
   * 初始化Socket事件监听
   * 设置各种与阶段和抢答相关的实时事件处理函数
   */
  const initSocketListeners = () => {
    console.log('StudentShow useStageStore.js: 初始化Socket事件监听器')
    
    // 监听阶段更新事件
    socket.value.on('stage:changed', (data) => {
      // 当服务器通知阶段变化时，更新当前阶段
      console.log('StudentShow useStageStore.js: 收到阶段变更事件:', data)
      currentStage.value = data.stage
      console.log('StudentShow useStageStore.js: 阶段已更新为:', currentStage.value)
    })
    
    // 监听抢答按钮激活事件
    socket.value.on('buzzer:activated', () => {
      // 当教师激活抢答功能时，启用抢答按钮并重置状态
      console.log('StudentShow useStageStore.js: 收到抢答激活事件')
      buzzerActive.value = true
      hasWon.value = false
      console.log('StudentShow useStageStore.js: 抢答按钮已激活:', buzzerActive.value)
    })
    
    // 监听抢答取消事件
    socket.value.on('buzzer:cancelled', () => {
      // 当教师取消抢答时，禁用抢答按钮并重置状态
      console.log('StudentShow useStageStore.js: 收到抢答取消事件')
      buzzerActive.value = false
      hasWon.value = false
      console.log('StudentShow useStageStore.js: 抢答按钮已禁用:', buzzerActive.value)
    })
    
    // 监听抢答结果事件
    socket.value.on('buzzer:winner', (data) => {
      // 检查当前用户是否是抢答获胜者
      console.log('StudentShow useStageStore.js: 收到抢答获胜者事件:', data)
      const { currentUser } = useUserStore()
      console.log(currentUser)
      const userId = currentUser._id
      console.log('userId-->', userId)
      console.log('StudentShow useStageStore.js: 本地用户ID:', userId, '获胜者ID:', data.id)
      // ElMessage
      if( userId === data.id ) {
        // ElMessage.success('抢答成功! 你是最棒的!')
        ElNotification({
          title: '抢答成功! 你是最棒的!',
          message: '等待老师提问',
          type: 'success'
        })
        hasWon.value = true
      } else {
        // ElMessage.error('抢答失败, 胜利者为: ' + data.avatar + ' ' + data.name)
        ElNotification({
          title: '抢答失败, 胜利者为: ' + data.avatar + ' ' + data.name,
          message: '等待老师提问',
          type: 'error'
        })
        hasWon.value = false
      }
      
      // hasWon.value = data.id === userId
      console.log('StudentShow useStageStore.js: 当前用户抢答状态:', hasWon.value ? '获胜' : '未获胜')
    })
    
    // 监听抢答重新激活事件
    socket.value.on('buzzer:reactivated', () => {
      // 当教师重新激活抢答时，重置状态
      console.log('StudentShow useStageStore.js: 收到抢答重新激活事件')
      buzzerActive.value = true
      hasWon.value = false
      console.log('StudentShow useStageStore.js: 抢答按钮已重新激活:', buzzerActive.value)
    })

    console.log('StudentShow useStageStore.js: Socket事件监听器初始化完成')
  }
  
  /**
   * 重置状态
   * 将所有状态恢复到初始值
   */
  const reset = () => {
    console.log('StudentShow useStageStore.js: 重置状态')
    currentStage.value = 1
    buzzerActive.value = false
    hasWon.value = false
    console.log('StudentShow useStageStore.js: 状态已重置 - 阶段:', currentStage.value, '抢答按钮:', buzzerActive.value)
  }
  
  // 返回状态和方法，供组件使用
  return {
    // 状态
    currentStage,
    loading,
    error,
    buzzerActive,
    hasWon,
    
    // Actions
    fetchCurrentStage,
    initSocketListeners,
    reset
  }
}) 