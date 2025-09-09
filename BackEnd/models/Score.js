const mongoose = require('mongoose');

const ScoreSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  group: {
    type: String,
    required: true,
    // enum: ['audio', 'video', 'image', 'text']
  },
  question: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question'
  },
  score: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ['answer', 'buzzer', 'presentation', 'bonus'],
    required: true
  },
  description: {
    type: String
  },
  stage: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Score', ScoreSchema); 