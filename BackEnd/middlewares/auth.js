const jwt = require('jsonwebtoken');
const config = require('../config/default');

module.exports = function(req, res, next) {
  // 检查是否是教师请求
  const isTeacher = req.headers['x-teacher-client'] === 'true';
  
  // 如果是教师端请求，设置默认教师用户并跳过认证
  if (isTeacher) {
    console.log('教师端API请求，跳过认证');
    req.user = {
      id: 'teacher',
      name: '教师',
      group: 'admin'
    };
    return next();
  }
  
  // 获取token
  const token = req.header('x-auth-token');

  // 检查token是否存在
  if (!token) {
    return res.status(401).json({ msg: '没有提供令牌，授权失败' });
  }

  try {
    // 验证token
    const decoded = jwt.verify(token, config.jwtSecret);
    
    // 将用户信息添加到请求对象
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: '令牌无效' });
  }
}; 