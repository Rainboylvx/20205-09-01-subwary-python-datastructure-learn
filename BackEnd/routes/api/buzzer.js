const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/auth');
const { createQuestionApi } = require('../../controllers/questionController');

let buzzerState = {
    id: null,
    title: null,
    description: null,
    active: false,
    winner: null,
    timestamp: null,
    participants: []
};

/**
 * @route   POST /api/buzzer/init
 * @desc    初始化抢答
 * @access  Private, 只有 teacher 才可以使用
 */
router.post('/init', auth, async (req, res) => {
  try {
    const io = req.app.get('io');
    if (!io) {
      return res.status(500).json({ message: '服务器内部错误：Socket.io未初始化' });
    }

    if(req.user.id === 'teacher' || req.body.id === 'teacher') {
        // 重置抢答状态
        buzzerState = {
            id: req.body.id || 'default',
            title: req.body.title || '抢答',
            description: req.body.description || '',
            active: req.body.active || false,
            winner: req.body.winner || null,
            timestamp: req.body.timestamp || Date.now(),
            participants: req.body.participants || []
        };
        
        // 如果设置为激活状态，发送激活广播
        if (buzzerState.active) {
            io.emit('buzzer:activated', {
                timestamp: buzzerState.timestamp
            });
            console.log('抢答已激活');
        }
        
        return res.status(200).json({ 
            message: '抢答初始化成功',
            buzzerState 
        });
    } else {
        return res.status(400).json({ message: '非法请求，仅教师可初始化抢答' });
    }
  } catch (err) {
    console.error('抢答初始化错误:', err.message);
    res.status(500).json({ message: '服务器错误' });
  }
});

/**
 * @route   POST /api/buzzer/buzz
 * @desc    处理用户抢答
 * @access  Private
 */
router.post('/buzz', auth, async (req, res) => {
  try {
    // 获取当前Socket.io实例中的抢答状态
    const io = req.app.get('io');
    if (!io) {
      return res.status(500).json({ message: '服务器内部错误：Socket.io未初始化' });
    }

    // 获取当前用户信息
    const user = req.user;
    
    // 获取抢答ID（如果有的话）
    const { buzzerId } = req.body;
    
    // 验证抢答是否处于激活状态
    if (!buzzerState.active) {
      return res.status(400).json({ 
        message: '抢答未激活',
        success: false
      });
    }
    
    // 检查是否已有获胜者
    if (buzzerState.winner) {
      return res.status(200).json({ 
        message: '抢答已结束，已有获胜者',
        success: false,
        winner: false
      });
    }
    
    // 记录参与者
    buzzerState.participants.push({
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        userGroup: user.group,
        buzzerId: buzzerId || 'default',
        timestamp: Date.now()
    });
    
    // 如果是第一个请求的用户，则为获胜者
    if (buzzerState.participants.length === 1) {
        // 设置获胜者信息
        buzzerState.winner = {
            id: user.id,
            name: user.name,
            avatar: user.avatar,
            group: user.group,
            timestamp: Date.now()
        };
        
        // 广播获胜者信息给所有客户端
        io.emit('buzzer:winner', user);

        try {
          // 创建问题记录
          const question = await createQuestionApi({ 
            title: buzzerState.title || '抢答问题',
            description: buzzerState.description || '',
            group: user.group,
            stage: buzzerState.stage || 1,
            needTeacherCheck: true,
            baseScore: 2,
            answeredBy: user.id,
            answer: '<p>数据在计算机中存取的形式是二进制</p>',
            description: '阶段一问题抢答' || ''
          });
          
          console.log('已创建抢答问题:', question);
          
          // 广播问题更新事件，通知前端刷新问题列表
          io.emit('question:update');
        } catch (err) {
          console.error('创建问题记录失败:', err.message);
        }
        
        return res.status(200).json({ 
            message: '抢答成功！',
            success: true,
            winner: true
        });
    } else {
        return res.status(200).json({ 
            message: '抢答未成功，你不是第一名',
            success: false,
            winner: false
        });
    }
  } catch (err) {
    console.error('抢答处理错误:', err.message);
    res.status(500).json({ message: '服务器错误' });
  }
});

/**
 * @route   GET /api/buzzer/status
 * @desc    获取当前抢答状态
 * @access  Private
 */
router.get('/status', auth, async (req, res) => {
  try {
    // 返回当前抢答状态
    return res.status(200).json({
      active: buzzerState.active,
      title: buzzerState.title,
      description: buzzerState.description,
      hasWinner: !!buzzerState.winner,
      timestamp: buzzerState.timestamp
    });
  } catch (err) {
    console.error('获取抢答状态错误:', err.message);
    res.status(500).json({ message: '服务器错误' });
  }
});

module.exports = router; 