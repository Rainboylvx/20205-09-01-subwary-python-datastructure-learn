const Question = require('../../models/Question');

module.exports = function(io, socket) {
  // 显示问题答案
  socket.on('question:show-answer', async (data) => {
    try {
      const { questionId, group } = data;
      
      // 验证问题ID
      if (!questionId) {
        socket.emit('question:error', { message: '无效的问题ID' });
        return;
      }
      
      // 获取问题信息
      const question = await Question.findById(questionId);
      if (!question) {
        socket.emit('question:error', { message: '问题不存在' });
        return;
      }
      
      console.log(`教师请求显示问题 ${questionId} 的答案`);
      
      // 广播,发送答案到教师端
      io.emit('question:show-answer-response', { 
        questionId,
        group: question.group
      });
      
      // 如果指定了组，可以向该组广播
    //   if (group) {
    //     io.to(group).emit('question:answer-broadcast', { 
    //       questionId,
    //       title: question.title
    //     });
    //   }
    } catch (err) {
      console.error('显示问题答案出错:', err);
      socket.emit('question:error', { message: '显示问题答案失败' });
    }
  });
}; 