import axios from 'axios'

/**
 * 创建axios实例，配置基本设置
 * 用于与后端API进行通信
 */
const api = axios.create({
  // 从环境变量获取API基础URL，或使用默认值
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  // 请求超时时间（毫秒）
  timeout: 10000,
  // 默认请求头
  headers: {
    'Content-Type': 'application/json'
  }
})

/**
 * 请求拦截器
 * 在发送请求前对请求进行处理
 * 主要用于添加认证信息
 */
api.interceptors.request.use(
  config => {
    // 从localStorage获取JWT令牌
    const token = localStorage.getItem('token')
    // 如果令牌存在，将其添加到请求头
    console.log('api.js token:',token)
    if (token) {
      if(token.includes("admin")){
        config.headers['x-teacher-client'] = 'true'
      }
      config.headers['x-auth-token'] = token
    }
    console.log('api.js: 请求头:', config.headers)
    return config
  },
  error => {
    // 请求错误处理
    return Promise.reject(error)
  }
)

/**
 * 响应拦截器
 * 在收到响应后对响应进行处理
 * 提取数据并处理常见错误
 */
api.interceptors.response.use(
  response => {
    // 直接返回响应中的数据部分
    return response.data
  },
  error => {
    const { response } = error
    // 处理401未授权错误
    if (response && response.status === 401) {
      console.error('未授权，请重新登录')
      // 可以在这里添加重定向到登录页的逻辑
    }
    return Promise.reject(error)
  }
)

/**
 * 用户认证相关API
 */
export const userApi = {
  /**
   * 用户登录或注册
   * @param {Object} userData - 用户数据（姓名、组、头像等）
   * @returns {Promise} - 包含token和用户信息的响应
   */
  login(userData) {
    return api.post('/auth/login', userData)
  },

  /**
   * 获取当前登录用户信息
   * @returns {Promise} - 包含用户信息的响应
   */
  getCurrentUser() {
    return api.get('/users/me')
  },

  /**
   * 获取所有用户信息
   * @returns {Promise} - 包含所有用户信息的响应
   */
  getAllUsers() {
    return api.get('/users')
  },

  /**
   * 获取用户列表（管理员使用）
   * @returns {Promise} - 包含用户列表的响应
   */
  getUsers() {
    return api.get('/users')
  },


  /**
   * 给特定组的用户加分
   * @route POST /api/users/:groupId/group-add-score
   * @access Private/Admin
   */ 
  addScoreToGroup( groupId, points) {
    return api.post(`/users/${groupId}/group-add-score`, { points })
  }
}

/**
 * 阶段控制相关API
 */
export const stageApi = {
  /**
   * 获取当前教学阶段
   * @returns {Promise} - 包含当前阶段信息的响应
   */
  getCurrentStage() {
    return api.get('/stages/current')
  }
}

/**
 * 问题相关API
 */
export const questionApi = {
  /**
   * 获取问题列表
   * @param {Object} params - 查询参数（组、阶段等）
   * @returns {Promise} - 包含问题列表的响应
   */
  getQuestions(params) {
    return api.get('/questions', { params })
  },

  /**
   * 根据ID获取特定问题
   * @param {string} id - 问题ID
   * @returns {Promise} - 包含问题详情的响应
   */
  getQuestion(id) {
    return api.get(`/questions/${id}`)
  },

  /**
   * 提交问题答案
   * @param {string} id - 问题ID
   * @param {Object} answer - 答案内容
   * @returns {Promise} - 包含提交结果的响应
   * TODO 没有这个 api 吧
   */
  submitAnswer(id, answer) {
    return api.post(`/questions/${id}/answer`, answer)
  },

  /**
   * 创建新问题
   * @param {Object} questionData - 问题数据
   * @returns {Promise} - 包含创建结果的响应
   */
  createQuestion(questionData) {
    return api.post('/questions', questionData)
  },

  // 没有stage0.vue 单独创建了提交,它的作用是当有用户已经
  createQuestion_for_stage0(questionData) {
    return api.post('/questions/stage0', questionData)
  },

  /**
   * 更新题目分数
   * @param {string} questionId - 题目ID
   * @param {Object} scoreData - 分数数据
   * @returns {Promise} - 包含更新结果的响应
   */
  updateQuestionScore(questionId, scoreData) {
    return api.put(`/questions/${questionId}/score`, scoreData)
  }
}

/**
 * 抢答相关API
 */
export const buzzerApi = {
  /**
   * 提交抢答请求
   * @param {string} buzzerId - 抢答ID
   * @returns {Promise} - 包含抢答结果的响应
   */
  buzz(buzzerId) {
    return api.post('/buzzer/buzz', { buzzerId })
  },

  /**
   * 获取当前抢答状态
   * @returns {Promise} - 包含抢答状态的响应
   */
  getStatus() {
    return api.get('/buzzer/status')
  },

  /**
   * 初始化抢答（教师用）
   * @param {Object} buzzerConfig - 抢答配置
   * @returns {Promise} - 包含初始化结果的响应
   */
  init(buzzerConfig) {
    return api.post('/buzzer/init', buzzerConfig)
  }
}

/**
 * 地铁站点相关API
 */
export const stationApi = {
  /**
   * 获取用户的地铁站点进度
   * @param {Object} params - 查询参数（阶段等）
   * @returns {Promise} - 包含站点进度的响应
   */
  getProgress(params) {
    return api.get('/stations/progress', { params })
  },

  /**
   * 点亮地铁站点
   * @param {Object} stationData - 站点数据
   * @returns {Promise} - 包含点亮结果的响应
   */
  lightStation(stationData) {
    return api.post('/stations/light', stationData)
  },

  /**
   * 获取站点统计信息
   * @param {Object} params - 查询参数
   * @returns {Promise} - 包含统计信息的响应
   */
  getStats(params) {
    return api.get('/stations/stats', { params })
  }
}

/**
 * 上传相关API
 */
export const uploadApi = {
  /**
   * 上传图片
   * @param {FormData} formData - 包含图片的表单数据
   * @returns {Promise} - 包含上传结果的响应
   */
  uploadImage(formData) {
    return api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  }
};

export default api