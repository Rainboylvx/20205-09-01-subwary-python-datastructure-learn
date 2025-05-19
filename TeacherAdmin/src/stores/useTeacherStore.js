import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { socket } from '@/plugins/socket'
import { ElNotification, ElMessageBox } from 'element-plus'
import { stageApi, questionApi, userApi, scoreApi, buzzerApi } from '@/api'

export const useTeacherStore = defineStore('teacher', () => {
  //--------------------------------  基础状态  --------------------------------
  const loading = ref(false)
  const error = ref(null)
  
  //--------------------------------  答案弹窗状态  --------------------------------
  // 是否显示答案弹窗
  const showAnswerModal = ref(false)
  // 答案内容
  const answerContent = ref('')
  // 问题标题
  const answerTitle = ref('')
  
  //--------------------------------  阶段管理  --------------------------------
  const currentStage = ref(1)
  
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
  
  //--------------------------------  用户和分组管理  --------------------------------
  const users = ref([])
  const groups = ref([
    { name: 'audio', displayName: '声音组', totalScore: 0, members: [] },
    { name: 'video', displayName: '视频组', totalScore: 0, members: [] },
    { name: 'image', displayName: '图像组', totalScore: 0, members: [] },
    { name: 'text', displayName: '文字组', totalScore: 0, members: [] }
  ])
  
  // 按组别获取用户
  const usersByGroup = computed(() => {
    const result = {}
    groups.value.forEach(group => {
      result[group.name] = users.value.filter(user => user.group === group.name)
    })
    return result
  })
  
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

  // 给所有用户增加分数
  const addScoreToAllUsers = async (points) => {
    try {
      loading.value = true
      error.value = null
      
      // 调用API增加分数
      const response = await userApi.addScoreToAllUsers(points)
      
      // 刷新用户列表
      await fetchUsers()
      
      loading.value = false
      
      ElNotification({
        title: '加分成功',
        message: response.message || `已给所有用户增加${points}分`,
        type: 'success'
      })
      
      return true
    } catch (err) {
      loading.value = false
      error.value = '给用户加分失败'
      console.error('addScoreToAllUsers 错误:', err)
      
      ElNotification({
        title: '加分失败',
        message: err.response?.data?.message || '操作未完成',
        type: 'error'
      })
      
      return false
    }
  }

  //--------------------------------  问题卡片管理  --------------------------------
  const questions = ref([])
  
  // 按组别获取问题
  const questionsByGroup = computed(() => {
    const result = {}
    groups.value.forEach(group => {
      result[group.name] = questions.value
        .filter(q => q.group === group.name)
        .filter(q => q.stage == currentStage.value)
        .filter(q => q.status !== 'rejected') // 过滤掉打回的问题
    })
    return result
  })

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

  //--------------------------------  抢答功能管理  --------------------------------
  const buzzerState = ref({
    active: false,
    winner: null,
    participants: []
  })
  
  // 激活/取消抢答
  const toggleBuzzerActive = async () => {
    if(buzzerState.value.active) {
      cancelBuzzer();
      ElNotification({
        title: '抢答已取消',
        message: '等待学生抢答...',
        type: 'warning'
      })
    } else {
      await buzzerApi.init({
        active: true,
        winner: null,
        participants: []
      })

      ElNotification({
        title: '抢答已激活',
        message: '等待学生抢答...',
        type: 'success'
      })
    }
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

  // 激活抢答
  const activateBuzzer = () => {
    socket.value.emit('buzzer:activate')
  }

  //--------------------------------  答案显示管理  --------------------------------
  // 获取并显示问题的答案
  const showQuestionAnswer = async (questionId) => {
    try {
      loading.value = true
      // 使用新增的API端点获取问题答案
      const response = await questionApi.getQuestionAnswer(questionId)
      loading.value = false
      
      if (!response || !response.answer) {
        ElNotification({
          title: '无法显示答案',
          message: '该问题暂无答案内容',
          type: 'warning'
        })
        return
      }
      
      // 设置答案内容和标题，显示全局Modal
      answerContent.value = response.answer
      answerTitle.value = response.title
      showAnswerModal.value = true
    } catch (err) {
      loading.value = false
      error.value = '获取答案失败'
      console.error('showQuestionAnswer 错误:', err)
      
      ElNotification({
        title: '获取答案失败',
        message: err.message || '服务器错误',
        type: 'error'
      })
    }
  }

  // 关闭答案弹窗
  const closeQuestionAnswer = () => {
    // 只有当弹窗正在显示时才发送关闭事件
    if (showAnswerModal.value) {
      showAnswerModal.value = false
      answerContent.value = ''
      answerTitle.value = ''
      // 通过socket通知后端关闭答案显示
      socket.value.emit('question:show-answer-close')
    }
  }

  //--------------------------------  Socket事件监听  --------------------------------
  // 初始化Socket事件监听
  const initSocketListeners = () => {
    // 用户上线/离线事件
    socket.value.on('user:online', (data) => {
      console.log('User online:', data)
      fetchUsers() // 刷新用户列表
    })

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

    // 问题更新事件
    socket.value.on('question:update', async () => {
      console.log('收到 question:update 事件，正在获取最新问题数据')
      try {
        // 从后台获取最新问题数据
        await fetchQuestions()

        //更新用户的信息
        await fetchUsers()
        console.log('问题数据已更新:', questions.value)
      } catch (error) {
        console.error('获取问题数据失败:', error)
      }
    })

    // 抢答相关事件
    socket.value.on('buzzer:winner', (winner) => {
      buzzerState.value.active = true
      buzzerState.value.winner = winner
    })

    socket.value.on('buzzer:completed', (data) => {
      buzzerState.value.active = false
      buzzerState.value.participants = data.participants
      fetchUsers() // 刷新用户分数
    })

    socket.value.on('buzzer:activated', () => {
      console.log('抢答激活')
      buzzerState.value.active = true
      buzzerState.value.winner = null
    })

    socket.value.on('buzzer:cancelled', () => {
      console.log('抢答取消')
      buzzerState.value.active = false
      buzzerState.value.winner = null
      buzzerState.value.participants = []
    })

    // 得分更新事件
    socket.value.on('score:update', () => {
      fetchUsers() // 刷新用户分数
    })

    // 监听显示答案请求
    socket.value.on('question:show-answer-response', async ({ questionId }) => {
      console.log('收到 question:show-answer-response 事件，问题ID:', questionId)
      // 显示答案
      await showQuestionAnswer(questionId)
    })

    // 监听关闭答案显示请求 
    socket.value.on('question:close-answer-response', async () => {
      console.log('收到 question:close-answer-response 事件')
      // 直接设置状态变量，不再调用closeQuestionAnswer方法
      showAnswerModal.value = false
      answerContent.value = ''
      answerTitle.value = ''
    })
  }

  //--------------------------------  初始化  --------------------------------
  // 初始化
  const init = async () => {
    await Promise.all([
      fetchCurrentStage(),
      fetchUsers(),
      fetchQuestions()
    ])
    initSocketListeners()
  }

  //--------------------------------  导出  --------------------------------
  return {
    // 状态
    currentStage,
    users,
    groups,
    questions,
    buzzerState,
    loading,
    error,
    
    // 答案弹窗状态
    showAnswerModal,
    answerContent,
    answerTitle,
    
    // Getters
    usersByGroup,
    questionsByGroup,
    
    // 阶段管理
    fetchCurrentStage,
    setStage,
    getStage,
    
    // 用户管理
    fetchUsers,
    
    // 问题管理
    fetchQuestions,
    judgeQuestion,
    showQuestionAnswer,
    closeQuestionAnswer,
    
    // 抢答管理
    toggleBuzzerActive,
    confirmBuzzerCorrect,
    rejectBuzzer,
    cancelBuzzer,
    activateBuzzer,
    
    // 给所有用户增加分数
    addScoreToAllUsers,
    
    // 初始化
    init
  }
}) 