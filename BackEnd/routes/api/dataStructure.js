const express = require('express');
const router = express.Router();
const User = require('../../models/User');
const StationProgress = require('../../models/StationProgress');
const Score = require('../../models/Score');
const auth = require('../../middlewares/auth');

/**
 * 提交Stage1数据类型选择答案
 * POST /api/dataStructure/stage1/submit
 */
router.post('/stage1/submit', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = req.user;
    const { 
      stationName, 
      stationId, 
      answers, 
      correctAnswers, 
      questionId 
    } = req.body;

    // 验证必要参数
    if (!stationName || !stationId || !answers || !correctAnswers || !questionId) {
      return res.status(400).json({
        success: false,
        message: '缺少必要参数'
      });
    }

    // 计算得分
    let correctCount = 0;
    const totalQuestions = Object.keys(correctAnswers).length;
    
    for (const key in correctAnswers) {
      if (answers[key] === correctAnswers[key]) {
        correctCount++;
      }
    }
    
    const score = Math.round((correctCount / totalQuestions) * 100);
    
    // 检查是否已经提交过
    const existingProgress = await StationProgress.findOne({
      userId,
      stationId,
      stage: 1
    });

    let stationProgress;
    if (existingProgress) {
      // 更新现有记录
      existingProgress.isLit = true;
      existingProgress.questionId = questionId;
      existingProgress.score = score;
      existingProgress.updatedAt = new Date();
      stationProgress = await existingProgress.save();
    } else {
      // 创建新记录
      stationProgress = new StationProgress({
        userId,
        stationId,
        stationName,
        stage: 1,
        isLit: true,
        questionId,
        score
      });
      await stationProgress.save();
    }

    // 更新用户总分
    await User.findByIdAndUpdate(userId, {
      $inc: { score: score }
    });

    // 记录得分详情
    await Score.create({
      user: userId,
      group: user.group,
      question: questionId,
      score: score,
      type: 'data_type_selection',
      stage: 1,
      description: `${stationName}站数据类型选择题，正确率：${correctCount}/${totalQuestions}`
    });

    // 广播给所有客户端
    const io = req.app.get('io');
    io.emit('stationLit', {
      userId,
      stationId,
      stationName,
      stage: 1,
      userName: user.name,
      userGroup: user.group,
      score: score
    });

    res.json({
      success: true,
      data: {
        stationProgress,
        score,
        correctCount,
        totalQuestions,
        message: `提交成功！得分：${score}分，${stationName}站已点亮！`
      }
    });

  } catch (error) {
    console.error('提交Stage1答案失败:', error);
    res.status(500).json({
      success: false,
      message: '提交答案失败',
      error: error.message
    });
  }
});

/**
 * 获取用户Stage1进度
 * GET /api/dataStructure/stage1/progress
 */
router.get('/stage1/progress', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    
    const progress = await StationProgress.find({
      userId,
      stage: 1
    }).sort({ stationId: 1 });
    
    res.json({
      success: true,
      data: progress
    });
  } catch (error) {
    console.error('获取Stage1进度失败:', error);
    res.status(500).json({
      success: false,
      message: '获取进度失败',
      error: error.message
    });
  }
});

/**
 * 获取Stage1题目信息（根据用户组别）
 * GET /api/dataStructure/stage1/question
 */
router.get('/stage1/question', auth, async (req, res) => {
  try {
    const userGroup = req.user.group;
    
    // 根据用户组别返回对应的题目信息
    const questionData = {
      1: {
        id: 'stage1_group1',
        title: '组一：西南枢纽站数据类型选择',
        description: '为5号线"西南枢纽"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
        stationName: '西南枢纽',
        stationId: 'station_001',
        features: [
          {
            key: 'name',
            label: '站点名',
            correctAnswer: 'string',
            explanation: '站点名是文本信息，应该使用字符串类型存储'
          },
          {
            key: 'distance',
            label: '距离下一站的距离（KM）',
            correctAnswer: 'float',
            explanation: '距离通常包含小数，应该使用浮点型存储'
          },
          {
            key: 'isTransfer',
            label: '是否为换乘站',
            correctAnswer: 'bool',
            explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
          },
          {
            key: 'capacity',
            label: '最大客流数',
            correctAnswer: 'int',
            explanation: '客流数是整数，应该使用整型存储'
          },
          {
            key: 'id',
            label: '站点ID编号',
            correctAnswer: 'int',
            explanation: 'ID编号通常是整数，应该使用整型存储'
          }
        ]
      },
      2: {
        id: 'stage1_group2',
        title: '组二：超强街站数据类型选择',
        description: '为5号线"超强街"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
        stationName: '超强街',
        stationId: 'station_002',
        features: [
          {
            key: 'name',
            label: '站点名',
            correctAnswer: 'string',
            explanation: '站点名是文本信息，应该使用字符串类型存储'
          },
          {
            key: 'distance',
            label: '距离下一站的距离（KM）',
            correctAnswer: 'float',
            explanation: '距离通常包含小数，应该使用浮点型存储'
          },
          {
            key: 'isTransfer',
            label: '是否为换乘站',
            correctAnswer: 'bool',
            explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
          },
          {
            key: 'capacity',
            label: '最大客流数',
            correctAnswer: 'int',
            explanation: '客流数是整数，应该使用整型存储'
          },
          {
            key: 'id',
            label: '站点ID编号',
            correctAnswer: 'int',
            explanation: 'ID编号通常是整数，应该使用整型存储'
          }
        ]
      },
      3: {
        id: 'stage1_group3',
        title: '组三：硅谷广场站数据类型选择',
        description: '为5号线"硅谷广场"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
        stationName: '硅谷广场',
        stationId: 'station_005',
        features: [
          {
            key: 'name',
            label: '站点名',
            correctAnswer: 'string',
            explanation: '站点名是文本信息，应该使用字符串类型存储'
          },
          {
            key: 'distance',
            label: '距离下一站的距离（KM）',
            correctAnswer: 'float',
            explanation: '距离通常包含小数，应该使用浮点型存储'
          },
          {
            key: 'isTransfer',
            label: '是否为换乘站',
            correctAnswer: 'bool',
            explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
          },
          {
            key: 'capacity',
            label: '最大客流数',
            correctAnswer: 'int',
            explanation: '客流数是整数，应该使用整型存储'
          },
          {
            key: 'id',
            label: '站点ID编号',
            correctAnswer: 'int',
            explanation: 'ID编号通常是整数，应该使用整型存储'
          }
        ]
      },
      4: {
        id: 'stage1_group4',
        title: '组四：人民广场站数据类型选择',
        description: '为5号线"人民广场"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
        stationName: '人民广场',
        stationId: 'station_007',
        features: [
          {
            key: 'name',
            label: '站点名',
            correctAnswer: 'string',
            explanation: '站点名是文本信息，应该使用字符串类型存储'
          },
          {
            key: 'distance',
            label: '距离下一站的距离（KM）',
            correctAnswer: 'float',
            explanation: '距离通常包含小数，应该使用浮点型存储'
          },
          {
            key: 'isTransfer',
            label: '是否为换乘站',
            correctAnswer: 'bool',
            explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
          },
          {
            key: 'capacity',
            label: '最大客流数',
            correctAnswer: 'int',
            explanation: '客流数是整数，应该使用整型存储'
          },
          {
            key: 'id',
            label: '站点ID编号',
            correctAnswer: 'int',
            explanation: 'ID编号通常是整数，应该使用整型存储'
          }
        ]
      }
    };

    // 处理数字和字符串格式的组别
    let groupKey = userGroup;
    if (typeof userGroup === 'string') {
      const groupMap = { 'audio': 1, 'video': 2, 'image': 3, 'text': 4 };
      groupKey = groupMap[userGroup] || userGroup;
    }

    const questionInfo = questionData[groupKey];
    
    if (!questionInfo) {
      return res.status(400).json({
        success: false,
        message: '未找到对应组别的题目信息'
      });
    }

    res.json({
      success: true,
      data: questionInfo
    });
  } catch (error) {
    console.error('获取Stage1题目信息失败:', error);
    res.status(500).json({
      success: false,
      message: '获取题目信息失败',
      error: error.message
    });
  }
});

module.exports = router;
