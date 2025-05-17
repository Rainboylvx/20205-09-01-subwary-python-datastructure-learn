import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { socket } from '@/plugins/socket'
import { stageApi, questionApi, userApi, scoreApi } from '@/api'

export const useTeacherStore = defineStore('teacher', () => {
  // 状态
  const currentStage = ref(1)
  const users = ref([])
  const groups = ref([
    { name: 'audio', displayName: '声音组', totalScore: 0, members: [] },
    { name: 'video', displayName: '视频组', totalScore: 0, members: [] },
    { name: 'image', displayName: '图像组', totalScore: 0, members: [] },
    { name: 'text', displayName: '文字组', totalScore: 0, members: [] }
  ])
  const questions = ref([])
  const buzzerState = ref({
    active: false,
    winner: null,
    participants: []
  })
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const usersByGroup = computed(() => {
    const result = {}
    groups.value.forEach(group => {
      result[group.name] = users.value.filter(user => user.group === group.name)
    })
    return result
  })

  const questionsByGroup = computed(() => {
    const result = {}
    groups.value.forEach(group => {
      result[group.name] = questions.value.filter(q => q.group === group.name)
    })
    return result
  })

  // 获取阶段
  const fetchCurrentStage = async () => {
    try {
      loading.value = true
      const { currentStage: stage } = await stageApi.getCurrentStage()
      currentStage.value = stage
      console.log('fetchCurrentStage 结果:', stage, '更新后的 currentStage:', currentStage.value)
      loading.value = false
    } catch (err) {
      error.value = '获取当前阶段失败'
      console.error('fetchCurrentStage 错误:', err)
      loading.value = false
    }
  }

  // 设置阶段
  const setStage = async (stage) => {
    try {
      loading.value = true
      // await stageApi.setStage(stage)
      console.log('setStage 调用前的 currentStage:', currentStage.value)
      currentStage.value = stage
      console.log('setStage 设置后的 currentStage:', currentStage.value)
      loading.value = false
      
      // 通过Socket广播更新
      console.log('socket emit setStage', stage)
      socket.value.emit('stage:set', { stage })
    } catch (err) {
      error.value = '设置阶段失败'
      console.error('setStage 错误:', err)
      loading.value = false
    }
  }

  const getStage = async () => {
    try {
      const { currentStage: stage } = await stageApi.getCurrentStage()
      console.log('getStage 结果:', stage, '当前 currentStage:', currentStage.value)
      currentStage.value = stage
      console.log('getStage 更新后 currentStage:', currentStage.value)
    } catch (err) {
      error.value = '获取当前阶段失败'
      console.error('getStage 错误:', err)
    }
  }

  // 获取用户列表
  const fetchUsers = async () => {
    try {
      loading.value = true
      const response = await userApi.getUsers()
      users.value = response
      loading.value = false
      
      // 更新各组成员
      groups.value.forEach(group => {
        group.members = users.value.filter(user => user.group === group.name)
      })
    } catch (err) {
      error.value = '获取用户列表失败'
      loading.value = false
    }
  }

  // 获取问题列表
  const fetchQuestions = async () => {
    try {
      loading.value = true
      const response = await questionApi.getQuestions()
      questions.value = response
      loading.value = false
    } catch (err) {
      error.value = '获取问题列表失败'
      loading.value = false
    }
  }

  // 激活抢答
  const activateBuzzer = () => {
    socket.value.emit('buzzer:activate')
  }

  // 确认抢答答案正确
  const confirmBuzzerCorrect = (scoreAdjustment = 0) => {
    socket.value.emit('buzzer:confirm-correct', { 
      scoreAdjustment,
      stage: currentStage.value
    })
  }

  // 拒绝抢答答案
  const rejectBuzzer = () => {
    socket.value.emit('buzzer:reject')
  }

  // 取消抢答
  const cancelBuzzer = () => {
    socket.value.emit('buzzer:cancel')
  }

  // 评判问题
  const judgeQuestion = async (questionId, status, scoreAdjustment = 0) => {
    try {
      loading.value = true
      await questionApi.judgeQuestion(questionId, { status, scoreAdjustment })
      await fetchQuestions() // 刷新问题列表
      loading.value = false
    } catch (err) {
      error.value = '评判问题失败'
      loading.value = false
    }
  }

  // 初始化Socket事件监听
  const initSocketListeners = () => {
    // 用户上线
    socket.value.on('user:online', (data) => {
      console.log('User online:', data)
      fetchUsers() // 刷新用户列表
    })

    // 用户离线
    socket.value.on('user:offline', (data) => {
      console.log('User offline:', data)
      fetchUsers() // 刷新用户列表
    })

    // 阶段变更事件监听
    socket.value.on('stage:changed', (data) => {
      console.log('收到 stage:changed 事件, 当前阶段:', currentStage.value, '新阶段:', data.stage)
      if (data && data.stage) {
        currentStage.value = data.stage
        console.log('更新后的 currentStage:', currentStage.value)
      }
    })

    // 抢答获胜者
    socket.value.on('buzzer:winner', (winner) => {
      buzzerState.value.active = true
      buzzerState.value.winner = winner
    })

    // 抢答结束
    socket.value.on('buzzer:completed', (data) => {
      buzzerState.value.active = false
      buzzerState.value.participants = data.participants
      fetchUsers() // 刷新用户分数
    })

    // 抢答重新激活
    socket.value.on('buzzer:reactivated', () => {
      buzzerState.value.active = true
      buzzerState.value.winner = null
    })

    // 抢答取消
    socket.value.on('buzzer:cancelled', () => {
      buzzerState.value.active = false
      buzzerState.value.winner = null
      buzzerState.value.participants = []
    })

    // 得分更新
    socket.value.on('score:update', () => {
      fetchUsers() // 刷新用户分数
    })
  }

  // 初始化
  const init = async () => {
    await Promise.all([
      fetchCurrentStage(),
      fetchUsers(),
      fetchQuestions()
    ])
    initSocketListeners()
  }

  return {
    // 状态
    currentStage,
    users,
    groups,
    questions,
    buzzerState,
    loading,
    error,
    
    // Getters
    usersByGroup,
    questionsByGroup,
    
    // Actions
    fetchCurrentStage,
    setStage,
    fetchUsers,
    fetchQuestions,
    activateBuzzer,
    confirmBuzzerCorrect,
    rejectBuzzer,
    cancelBuzzer,
    judgeQuestion,
    init,
    getStage
  }
}) 