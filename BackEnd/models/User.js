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

// 虚拟字段：关联用户的所有分数记录
UserSchema.virtual('questions', {
  ref: 'Question',
  localField: '_id',
  foreignField: 'answeredBy'
});

// 确保虚拟字段在JSON序列化时被包含
UserSchema.set('toJSON', { virtuals: true });
UserSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('User', UserSchema); 