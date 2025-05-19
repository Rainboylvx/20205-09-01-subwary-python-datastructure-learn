import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 3000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
api.interceptors.request.use(
  config => {
    // 添加教师客户端标识
    config.headers['x-teacher-client'] = 'true';
    
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['x-auth-token'] = token
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    const { response } = error
    if (response && response.status === 401) {
      // 处理未授权错误
      console.error('未授权，请登录')
    }
    return Promise.reject(error)
  }
)

// 阶段控制API
export const stageApi = {
  getCurrentStage() {
    return api.get('/stages/current')
  },
  setStage(stage) {
    return api.put('/stages/current', { stage })
  },
  setUserStage(userId, stage) {
    return api.put(`/stages/user/${userId}`, { stage })
  }
}

// 问题API
export const questionApi = {
  getQuestions(params) {
    return api.get('/questions', { params })
  },
  getQuestion(id) {
    return api.get(`/questions/${id}`)
  },
  judgeQuestion(id, data) {
    return api.put(`/questions/${id}/judge`, data)
  },
  /**
   * 获取问题答案（教师端专用）
   * @param {string} id - 问题ID
   * @returns {Promise} - 包含问题答案的响应
   */
  getQuestionAnswer(id) {
    return api.get(`/questions/${id}/answer`)
  }
}

// 用户API
export const userApi = {
  getUsers() {
    return api.get('/users')
  },
  getGroupUsers(group) {
    return api.get('/users/group', { params: { group } })
  },
  /**
   * 给所有用户增加分数
   * @param {number} points - 要增加的分数
   * @returns {Promise} - 包含操作结果的响应
   */
  addScoreToAllUsers(points) {
    return api.post('/users/add-score-all', { points })
  }
}

// 得分API
export const scoreApi = {
  getScores() {
    return api.get('/scores')
  },
  getLeaderboard() {
    return api.get('/scores/leaderboard')
  }
}

// 抢答API
export const buzzerApi = {
  /**
   * 初始化抢答
   * @param {Object} buzzerConfig - 抢答配置
   * @returns {Promise} - 包含初始化结果的响应
   */
  init(buzzerConfig) {
    return api.post('/buzzer/init', { 
      id: 'teacher', 
      ...buzzerConfig 
    })
  },
  
  /**
   * 获取当前抢答状态
   * @returns {Promise} - 包含抢答状态的响应
   */
  getStatus() {
    return api.get('/buzzer/status')
  },
  
  /**
   * 获取抢答参与者列表
   * @returns {Promise} - 包含参与者列表的响应
   */
  getParticipants() {
    return api.get('/buzzer/participants')
  },
  
  /**
   * 确认抢答获胜者回答正确
   * @param {Object} data - 确认数据，包含得分调整
   * @returns {Promise} - 包含操作结果的响应
   */
  confirmCorrect(data) {
    return api.post('/buzzer/confirm-correct', data)
  },
  
  /**
   * 拒绝抢答获胜者的回答
   * @returns {Promise} - 包含操作结果的响应
   */
  reject() {
    return api.post('/buzzer/reject')
  },
  
  /**
   * 取消当前抢答
   * @returns {Promise} - 包含操作结果的响应
   */
  cancel() {
    return api.post('/buzzer/cancel')
  },
  
  /**
   * 激活抢答
   * @param {Object} config - 激活配置
   * @returns {Promise} - 包含操作结果的响应
   */
  activate(config = {}) {
    return api.post('/buzzer/activate', config)
  }
}

export default api 