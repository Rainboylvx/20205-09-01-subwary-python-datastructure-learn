// DeepSeek AI 配置文件

export const DEEPSEEK_CONFIG = {
  // TODO: 请在这里填写您的DeepSeek API Key
  API_KEY: 'sk-29c1267579eb46659a60273c5b47bf23',
  
  // DeepSeek API 基础URL
  BASE_URL: 'https://api.deepseek.com',
  
  // 默认模型
  MODEL: 'deepseek-chat',
  
  // 默认参数
  DEFAULT_PARAMS: {
    max_tokens: 2000,
    temperature: 0.7,
    top_p: 0.95
  }
}

// 检查API Key是否已配置
export const isDeepSeekConfigured = () => {
  return DEEPSEEK_CONFIG.API_KEY && DEEPSEEK_CONFIG.API_KEY.length > 0
}

// 获取完整的API URL
export const getApiUrl = (endpoint) => {
  return `${DEEPSEEK_CONFIG.BASE_URL}${endpoint}`
}

// 获取请求头
export const getHeaders = () => {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${DEEPSEEK_CONFIG.API_KEY}`
  }
}

// 创建聊天请求体
export const createChatRequest = (prompt, options = {}) => {
  return {
    model: DEEPSEEK_CONFIG.MODEL,
    messages: [
      {
        role: 'user',
        content: prompt
      }
    ],
    ...DEEPSEEK_CONFIG.DEFAULT_PARAMS,
    ...options
  }
}
