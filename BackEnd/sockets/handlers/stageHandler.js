const User = require('../../models/User');
const Group = require('../../models/Group');

module.exports = function(io, socket) {
  // 教师设置当前阶段
  socket.on('stage:set', async (data) => {
    try {
      const { stage } = data;
      
      // 验证阶段值
      if (!stage || stage < 1 || stage > 5) {
        socket.emit('stage:error', { message: '无效的阶段值' });
        return;
      }
      
      // 更新所有用户的当前阶段
      await User.updateMany({}, { currentStage: stage });
      
      // 更新所有组的当前阶段
      await Group.updateMany({}, { currentStage: stage });
      
      // 广播阶段变更
      console.log('socket broadcast emit stage:changed', stage)
      io.emit('stage:changed', { stage });
      
      console.log(`阶段已更改为: ${stage}`);
    } catch (err) {
      console.error('设置阶段出错:', err);
      socket.emit('stage:error', { message: '更新阶段失败' });
    }
  });
  
  // 教师设置特定组的阶段
  socket.on('stage:set-group', async (data) => {
    try {
      const { group, stage } = data;
      
      // 验证阶段值和组名
      if (!stage || stage < 1 || stage > 5) {
        socket.emit('stage:error', { message: '无效的阶段值' });
        return;
      }
      
      if (!group || !['audio', 'video', 'image', 'text'].includes(group)) {
        socket.emit('stage:error', { message: '无效的组名' });
        return;
      }
      
      // 更新指定组所有用户的当前阶段
      await User.updateMany({ group }, { currentStage: stage });
      
      // 更新组的当前阶段
      await Group.updateOne({ name: group }, { currentStage: stage });
      
      // 广播组阶段变更
      io.to(group).emit('stage:changed', { stage });
      
      console.log(`组 ${group} 的阶段已更改为: ${stage}`);
    } catch (err) {
      console.error('设置组阶段出错:', err);
      socket.emit('stage:error', { message: '更新组阶段失败' });
    }
  });
  
  // 用户请求当前阶段
  socket.on('stage:get-current', async () => {
    try {
      // 如果是教师用户，返回默认阶段1
      if (socket.user.id === 'teacher') {
        const user = await User.findOne();
        if(user){
          // 如果用户存在，则返回用户当前阶段
          socket.emit('stage:current', { stage: user.currentStage });
        }
        else{
          socket.emit('stage:current', { stage: 1 });
        }
        return;
      }
      
      // 获取用户当前阶段
      const user = await User.findById(socket.user.id);
      if (!user) {
        socket.emit('stage:error', { message: '用户不存在' });
        return;
      }
      
      socket.emit('stage:current', { stage: user.currentStage });
    } catch (err) {
      console.error('获取当前阶段出错:', err);
      socket.emit('stage:error', { message: '获取当前阶段失败' });
    }
  });
}; 