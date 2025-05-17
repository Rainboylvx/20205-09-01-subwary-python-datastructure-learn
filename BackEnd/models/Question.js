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
    default: 'pending'
  },
  answeredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  answer: {
    type: mongoose.Schema.Types.Mixed
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Question', QuestionSchema); 