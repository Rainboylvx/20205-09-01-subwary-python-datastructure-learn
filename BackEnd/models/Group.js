const mongoose = require('mongoose');

const GroupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    enum: ['audio', 'video', 'image', 'text'],
    unique: true
  },
  displayName: {
    type: String,
    required: true
  },
  totalScore: {
    type: Number,
    default: 0
  },
  memberCount: {
    type: Number,
    default: 0
  },
  currentStage: {
    type: Number,
    default: 1
  },
  answeredQuestions: [
    {
      questionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Question'
      },
      answeredBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      score: {
        type: Number,
        default: 0
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Group', GroupSchema); 