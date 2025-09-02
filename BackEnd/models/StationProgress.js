const mongoose = require('mongoose');

const StationProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  stationId: {
    type: String,
    required: true
  },
  stationName: {
    type: String,
    required: true
  },
  stage: {
    type: Number,
    required: true,
    min: 0,
    max: 5
  },
  isLit: {
    type: Boolean,
    default: false
  },
  litAt: {
    type: Date
  },
  questionId: {
    type: String  // 哪个题目点亮了这个站点
  },
  score: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 创建复合索引
StationProgressSchema.index({ userId: 1, stationId: 1, stage: 1 }, { unique: true });

// 更新时间戳
StationProgressSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.isLit && !this.litAt) {
    this.litAt = Date.now();
  }
  next();
});

module.exports = mongoose.model('StationProgress', StationProgressSchema);

