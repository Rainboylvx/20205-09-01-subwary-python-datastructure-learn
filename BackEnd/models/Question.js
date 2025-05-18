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
    type: String,
    required: true,
    enum: ['audio', 'video', 'image', 'text']
  },
  stage: {
    type: Number,
    required: true,
    min: 1,
    max: 5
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
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Question', QuestionSchema); 