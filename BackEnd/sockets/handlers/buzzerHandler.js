const User = require('../../models/User');
const Score = require('../../models/Score');
const Group = require('../../models/Group');
const config = require('../../config/default');

// 保存当前抢答状态
let buzzerState = {
  active: false,
  winner: null,
  timestamp: null,
  participants: []
};

module.exports = function(io, socket) {
  // 处理内部抢答事件（从HTTP API触发）
  io.on('internal:buzzer:press', async (data) => {
    console.log(`收到内部抢答事件: 用户 ${data.userName} (${data.userId})`);
    
    // 验证抢答是否处于激活状态
    if (!buzzerState.active) {
      console.log(`抢答未激活，拒绝用户 ${data.userName} 的请求`);
      return;
    }
    
    // 检查是否已有获胜者
    if (buzzerState.winner) {
      console.log(`已有获胜者，拒绝用户 ${data.userName} 的抢答`);
      return;
    }
    
    // 记录获胜者信息 (注：参与者记录已在API路由中处理)
    buzzerState.winner = {
      id: data.userId,
      name: data.userName,
      avatar: data.userAvatar,
      group: data.userGroup,
      timestamp: Date.now()
    };
    
    // 广播获胜者信息给所有客户端
    io.emit('buzzer:winner', buzzerState.winner);
    
    console.log(`抢答胜利: ${data.userName}, ID: ${data.userId}, 组: ${data.userGroup}`);
  });

  // 教师激活抢答
  socket.on('buzzer:activate', () => {
    // 清空之前的抢答状态
    buzzerState = {
      active: true,
      winner: null,
      timestamp: Date.now(),
      participants: []
    };
    
    // 广播抢答已激活
    io.emit('buzzer:activated', {
      timestamp: buzzerState.timestamp
    });
    
    console.log('抢答已激活');
  });
  
  // 学生点击抢答
  socket.on('buzzer:press', async () => {
    // 验证抢答是否处于激活状态
    if (!buzzerState.active) {
      socket.emit('buzzer:error', { message: '抢答未激活' });
      return;
    }
    
    // 检查是否已有获胜者
    if (buzzerState.winner) {
      socket.emit('buzzer:too-late', { 
        winner: buzzerState.winner 
      });
      return;
    }
    
    // 记录参与者
    buzzerState.participants.push({
      user: {
        id: socket.user.id,
        name: socket.user.name,
        avatar: socket.user.avatar,
        group: socket.user.group
      },
      timestamp: Date.now()
    });
    
    // 如果是第一个按下抢答的，则为获胜者
    if (buzzerState.participants.length === 1) {
      buzzerState.winner = {
        id: socket.user.id,
        name: socket.user.name,
        avatar: socket.user.avatar,
        group: socket.user.group,
        timestamp: Date.now()
      };
      
      // 广播获胜者信息
      io.emit('buzzer:winner', buzzerState.winner);
      
      console.log(`抢答胜利: ${socket.user.name}, ID: ${socket.user.id}, 组: ${socket.user.group}`);
      
      // 更新用户得分 (先不加分，等教师确认正确后才加分)
      // 可以在这里预先记录抢答成功
    } else {
      // 告知用户抢答失败
      socket.emit('buzzer:failed', {
        winner: buzzerState.winner,
        rank: buzzerState.participants.length
      });
    }
  });
  
  // 教师确认抢答获胜者答案正确
  socket.on('buzzer:confirm-correct', async (data) => {
    if (!buzzerState.winner) {
      socket.emit('buzzer:error', { message: '没有抢答获胜者' });
      return;
    }
    
    const { scoreAdjustment = 0 } = data || {};
    const winnerId = buzzerState.winner.id;
    const winnerGroup = buzzerState.winner.group;
    
    // 计算最终得分
    const finalScore = config.scoreSettings.buzzerWin + scoreAdjustment;
    
    try {
      // 更新用户得分
      await User.findByIdAndUpdate(
        winnerId,
        { $inc: { score: finalScore } }
      );
      
      // 更新组得分
      await Group.findOneAndUpdate(
        { name: winnerGroup },
        { $inc: { totalScore: finalScore } }
      );
      
      // 记录得分
      await Score.create({
        user: winnerId,
        group: winnerGroup,
        score: finalScore,
        type: 'buzzer',
        stage: data.stage || 1,
        description: scoreAdjustment !== 0 ? 
          `基础抢答分 ${config.scoreSettings.buzzerWin} + 调整分 ${scoreAdjustment}` :
          '抢答得分'
      });
      
      // 广播得分更新
      io.emit('score:update', {
        userId: winnerId,
        group: winnerGroup,
        score: finalScore,
        totalScore: (await User.findById(winnerId)).score,
        groupTotalScore: (await Group.findOne({ name: winnerGroup })).totalScore
      });
      
      // 重置抢答状态
      buzzerState.active = false;
      
      // 广播抢答结果
      io.emit('buzzer:completed', {
        winner: buzzerState.winner,
        participants: buzzerState.participants
      });
      
      console.log(`抢答确认正确: 用户 ${buzzerState.winner.name} 获得 ${finalScore} 分`);
    } catch (err) {
      console.error('抢答确认得分出错:', err);
      socket.emit('buzzer:error', { message: '更新得分失败' });
    }
  });
  
  // 教师拒绝抢答获胜者答案
  socket.on('buzzer:reject', () => {
    if (!buzzerState.winner) {
      socket.emit('buzzer:error', { message: '没有抢答获胜者' });
      return;
    }
    
    // 记录被拒绝的获胜者
    const rejectedWinner = buzzerState.winner;
    
    // 重置抢答状态，准备下一轮
    buzzerState = {
      active: true,  // 保持激活状态，继续抢答
      winner: null,
      timestamp: Date.now(),
      participants: [],
      previousRejected: rejectedWinner
    };
    
    // 广播抢答重新开始
    io.emit('buzzer:reactivated', {
      timestamp: buzzerState.timestamp,
      previousRejected: rejectedWinner
    });
    
    console.log(`抢答答案被拒绝: ${rejectedWinner.name}, 重新激活抢答`);
  });
  
  // 教师取消抢答
  socket.on('buzzer:cancel', () => {
    // 重置抢答状态
    buzzerState = {
      active: false,
      winner: null,
      timestamp: null,
      participants: []
    };
    
    // 广播抢答已取消
    io.emit('buzzer:cancelled');
    
    console.log('抢答已取消');
  });
  
  // 获取当前抢答状态
  socket.on('buzzer:get-state', () => {
    socket.emit('buzzer:state', buzzerState);
  });
};