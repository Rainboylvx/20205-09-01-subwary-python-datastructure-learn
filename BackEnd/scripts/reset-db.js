/**
 * 数据库重置脚本
 * 用途：清空数据库中的所有集合
 * 
 * 使用方法：
 * node scripts/reset-db.js
 */

const mongoose = require('mongoose');
require('dotenv').config();

// 导入所有模型
const User = require('../models/User');
const Question = require('../models/Question');
const Group = require('../models/Group');
const Score = require('../models/Score');

// 数据库连接URI
const dbURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/info_encoding_system';

// 连接数据库
mongoose.connect(dbURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB 连接成功'))
.catch(err => {
  console.error('MongoDB 连接失败:', err.message);
  process.exit(1);
});

/**
 * 清空所有集合的数据
 */
const resetDatabase = async () => {
  try {
    // 确认操作
    console.log('警告: 此操作将清空数据库中的所有数据！');
    console.log('数据库:', dbURI);
    console.log('将清空的集合: User, Question, Group, Score');
    console.log('按 Ctrl+C 取消操作，或等待 5 秒继续...');
    
    // 等待5秒，给用户取消的机会
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // 清空各个集合
    await User.deleteMany({});
    console.log('✅ 已清空 User 集合');
    
    await Question.deleteMany({});
    console.log('✅ 已清空 Question 集合');
    
    await Group.deleteMany({});
    console.log('✅ 已清空 Group 集合');
    
    await Score.deleteMany({});
    console.log('✅ 已清空 Score 集合');
    
    console.log('🎉 数据库重置完成!');
    
    // 初始化默认组
    await initDefaultGroups();
    
    // 完成后断开连接
    mongoose.connection.close();
    console.log('MongoDB 连接已关闭');
    process.exit(0);
  } catch (error) {
    console.error('重置数据库时出错:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};

/**
 * 初始化默认的组
 */
const initDefaultGroups = async () => {
  try {
    const defaultGroups = [
      { name: 'audio', displayName: '声音组', totalScore: 0 },
      { name: 'video', displayName: '视频组', totalScore: 0 },
      { name: 'image', displayName: '图像组', totalScore: 0 },
      { name: 'text', displayName: '文字组', totalScore: 0 }
    ];
    
    for (const group of defaultGroups) {
      await Group.create(group);
    }
    
    console.log('✅ 已初始化默认组');
  } catch (error) {
    console.error('初始化默认组时出错:', error);
    throw error;
  }
};

// 执行重置操作
resetDatabase(); 