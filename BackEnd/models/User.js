const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  group: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
    // validate: {
    //   validator: function(value) {
    //     // 支持旧的字符串格式和新的数字格式
    //     return typeof value === 'string' && ['audio', 'video', 'image', 'text'].includes(value) ||
    //            typeof value === 'number' && [1, 2, 3, 4].includes(value);
    //   },
    //   message: 'Group must be either audio/video/image/text or 1/2/3/4'
    // }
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