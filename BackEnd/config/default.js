module.exports = {
  // JWT密钥，实际部署时应放在环境变量中
  jwtSecret: process.env.JWT_SECRET || 'info_encoding_system_secret_key',
  
  // JWT过期时间
  jwtExpire: '24h',
  
  // 基础分数设置
  scoreSettings: {
    correctAnswer: 2,  // 正确回答的基础分
    buzzerWin: 5,       // 抢答成功的额外分数
    groupPresentation: 15 // 小组汇报的基础分
  },
  
  // 各阶段的配置
  stages: {
    totalStages: 5,
    defaultStage: 1
  }
}; 