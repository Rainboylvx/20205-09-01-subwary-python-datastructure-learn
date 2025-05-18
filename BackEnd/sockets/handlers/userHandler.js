const User = require('../../models/User');
const Group = require('../../models/Group');

module.exports = function(io, socket) {
  // 处理客户端广播请求
  socket.on('user:broadcast', async (data) => {
    try {
      const { message, type } = data;
      
      if (!message) {
        socket.emit('user:error', { message: '广播内容不能为空' });
        return;
      }

      // 获取发送者信息
      const sender = {
        id: socket.user.id,
        name: socket.user.name,
        avatar: socket.user.avatar,
        group: socket.user.group
      };

      // 广播消息给所有客户端
      io.emit('user:broadcast-message', {
        sender,
        message,
        type: type || 'info',
        timestamp: Date.now()
      });

      console.log(`用户 ${sender.name} 发送广播: ${message}`);

    } catch (err) {
      console.error('处理广播请求出错:', err);
      socket.emit('user:error', { message: '发送广播失败' });
    }
  });
  // 获取所有在线用户
  socket.on('user:get-online', async () => {
    try {
      // 获取所有用户
      const users = await User.find(
        {}, 
        'name avatar group score currentStage'
      );
      
      socket.emit('user:list', { users });
    } catch (err) {
      console.error('获取用户列表出错:', err);
      socket.emit('user:error', { message: '获取用户列表失败' });
    }
  });
  
  // 获取组内所有用户
  socket.on('user:get-group', async (data) => {
    try {
      const { group } = data;
      
      if (!group) {
        socket.emit('user:error', { message: '未提供组名' });
        return;
      }
      
      // 获取指定组的所有用户
      const users = await User.find(
        { group }, 
        'name avatar score currentStage'
      );
      
      socket.emit('user:group-list', { group, users });
    } catch (err) {
      console.error('获取组用户列表出错:', err);
      socket.emit('user:error', { message: '获取组用户列表失败' });
    }
  });
  
  // 获取所有组信息
  socket.on('group:get-all', async () => {
    try {
      // 获取所有组
      const groups = await Group.find({});
      
      socket.emit('group:list', { groups });
    } catch (err) {
      console.error('获取组列表出错:', err);
      socket.emit('group:error', { message: '获取组列表失败' });
    }
  });
  
  // 更新用户心跳
  socket.on('user:heartbeat', async () => {
    try {
      // 跳过教师用户
      if (socket.user.id === 'teacher') {
        return;
      }
      
      // 更新用户的最后活动时间
      await User.findByIdAndUpdate(
        socket.user.id, 
        { lastActivity: Date.now() }
      );
    } catch (err) {
      console.error('更新用户心跳出错:', err);
    }
  });
  
  // 获取用户得分排行
  socket.on('score:leaderboard', async () => {
    try {
      // 获取用户得分排行
      const users = await User.find({})
        .sort({ score: -1 })
        .limit(10)
        .select('name avatar group score');
      
      // 获取组得分排行
      const groups = await Group.find({})
        .sort({ totalScore: -1 })
        .select('name displayName totalScore memberCount');
      
      socket.emit('score:leaderboard-data', { users, groups });
    } catch (err) {
      console.error('获取得分排行出错:', err);
      socket.emit('score:error', { message: '获取得分排行失败' });
    }
  });
}; 