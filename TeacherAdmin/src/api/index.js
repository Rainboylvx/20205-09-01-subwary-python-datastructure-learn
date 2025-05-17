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
  }
}

// 用户API
export const userApi = {
  getUsers() {
    return api.get('/users')
  },
  getGroupUsers(group) {
    return api.get('/users/group', { params: { group } })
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

export default api 