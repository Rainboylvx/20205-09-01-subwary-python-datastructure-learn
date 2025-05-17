const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  group: {
    type: String,
    required: true,
    enum: ['audio', 'video', 'image', 'text']
  },
  avatar: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    default: 0
  },
  ip: {
    type: String
  },
  lastActivity: {
    type: Date,
    default: Date.now
  },
  currentStage: {
    type: Number,
    default: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', UserSchema); 