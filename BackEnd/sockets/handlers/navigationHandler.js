/**
 * 导航同步处理程序
 * 用于同步多个教师终端的导航状态
 */
module.exports = function(io, socket) {
  // 同步导航状态
  socket.on('navigation:sync', (data) => {
    try {
      const { sectionIndex } = data;
      
      console.log(`教师终端(${socket.id})请求同步导航状态: 切换到section ${sectionIndex}`);
      
      // 广播到其他教师终端，不包括发送者
      socket.broadcast.emit('navigation:update', { 
        sectionIndex,
        sourceId: socket.id
      });
    } catch (err) {
      console.error('同步导航状态出错:', err);
      socket.emit('navigation:error', { message: '同步导航状态失败' });
    }
  });
}; 