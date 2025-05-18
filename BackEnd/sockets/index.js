const jwt = require('jsonwebtoken');
const config = require('../config/default');
const User = require('../models/User');

// 导入Socket处理程序
const userHandler = require('./handlers/userHandler');
const buzzerHandler = require('./handlers/buzzerHandler');
const stageHandler = require('./handlers/stageHandler');
const questionHandler = require('./handlers/questionHandler');
const navigationHandler = require('./handlers/navigationHandler');

module.exports = function(io) {
  // 中间件：验证用户
  io.use(async (socket, next) => {
    const token = socket.handshake.auth.token;
    const isTeacher = socket.handshake.auth.isTeacher === 'true';
    
    // 如果是教师端，跳过认证
    if (isTeacher) {
      console.log('教师端连接，跳过认证');
      socket.user = { 
        id: 'teacher',
        name: '教师',
        group: 'admin'
      };
      return next();
    }
    
    if (!token) {
      return next(new Error('未授权'));
    }
    
    try {
      // 验证token
      const decoded = jwt.verify(token, config.jwtSecret);
      socket.user = decoded.user;
      
      // 更新用户的最后活动时间
      await User.findByIdAndUpdate(socket.user.id, { 
        lastActivity: Date.now() 
      });
      
      next();
    } catch (err) {
      return next(new Error('令牌无效'));
    }
  });
  
  io.on('connection', (socket) => {
    console.log(`用户已连接: ${socket.user.name}, ID: ${socket.user.id}, 组: ${socket.user.group}`);
    
    // 将用户加入其组的房间
    socket.join(socket.user.group);
    
    // 如果是教师，加入教师房间
    if (socket.user.id === 'teacher') {
      socket.join('teachers');
    } else {
      // 如果不是教师，则广播用户上线消息
      socket.broadcast.emit('user:online', {
        userId: socket.user.id,
        group: socket.user.group
      });
    }
    
    // 注册用户相关事件处理
    userHandler(io, socket);
    
    // 注册抢答相关事件处理
    buzzerHandler(io, socket);
    
    // 注册阶段控制相关事件处理
    stageHandler(io, socket);
    
    // 注册问题相关事件处理
    questionHandler(io, socket);
    
    // 注册导航同步相关事件处理
    navigationHandler(io, socket);
    
    // 断开连接
    socket.on('disconnect', () => {
      console.log(`用户已断开连接: ${socket.user.name}, ID: ${socket.user.id}`);
      
      // 如果不是教师，则广播用户离线消息
      if (socket.user.id !== 'teacher') {
        // 将用户状态设为离线
        socket.broadcast.emit('user:offline', {
          userId: socket.user.id,
          group: socket.user.group
        });
      }
    });
  });
}; 