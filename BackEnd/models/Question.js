const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  group: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
  stage: {
    type: Number,
    required: true,
    min: 0,  // 支持准备阶段 stage 0
    max: 5
  },
  stationName: {
    type: String  // 关联的地铁站点名称
  },
  stationId: {
    type: String  // 关联的地铁站点ID
  },
  features: [{
    key: String,
    label: String,
    correctAnswer: String,
    explanation: String
  }],
  options: [{
    value: String,
    label: String,
    isCorrect: Boolean
  }],
  correctAnswers: [String],  // 支持多个正确答案
  bestAnswer: String,  // 最佳答案
  explanation: {
    type: mongoose.Schema.Types.Mixed  // 支持字符串或对象格式的解释
  },
  autoGrade: {
    type: Boolean,
    default: false  // 是否自动评分
  },
  needTeacherCheck: {
    type: Boolean,
    default: true
  },
  baseScore: {
    type: Number,
    default: 10
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'completed', 'rejected'],
    default: 'pending' //pending 表示，老师正在审核中，active 表示，老师已经审核通过，completed 表示，老师已经审核通过，rejected 表示，老师已经审核不通过
  },
  answeredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  answer: {
    type: String //这个回答它的本质就是一串 html 代码
  },
  score: {
    type: Number,
    min: 0,
    max: 100
  },
  comment: {
    type: String // 教师评语
  },
  isReviewed: {
    type: Boolean,
    default: false // 是否已审核
  },
  reviewedAt: {
    type: Date // 审核时间
  },
  // reviewedBy: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: 'User' // 审核教师
  // },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Question', QuestionSchema); 