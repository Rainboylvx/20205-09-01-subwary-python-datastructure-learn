const express = require('express');
const router = express.Router();
const StationProgress = require('../models/StationProgress');
const User = require('../models/User');
const auth = require('../middlewares/auth');

/**
 * 获取用户的地铁站点进度
 * GET /api/stations/progress
 */
router.get('/progress', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { stage } = req.query;

    const query = { userId };
    if (stage !== undefined) {
      query.stage = parseInt(stage);
    }

    const progress = await StationProgress.find(query).sort({ stage: 1, stationId: 1 });
    
    res.json({
      success: true,
      data: progress
    });
  } catch (error) {
    console.error('获取站点进度失败:', error);
    res.status(500).json({
      success: false,
      message: '获取站点进度失败',
      error: error.message
    });
  }
});

/**
 * 点亮地铁站点
 * POST /api/stations/light
 */
router.post('/light', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { stationId, stationName, stage, questionId, score } = req.body;

    if (!stationId || !stationName || stage === undefined) {
      return res.status(400).json({
        success: false,
        message: '缺少必要参数'
      });
    }

    // 查找或创建站点进度记录
    let stationProgress = await StationProgress.findOne({
      userId,
      stationId,
      stage: parseInt(stage)
    });

    if (stationProgress) {
      // 更新现有记录
      stationProgress.isLit = true;
      stationProgress.questionId = questionId;
      stationProgress.score = score || stationProgress.score;
    } else {
      // 创建新记录
      stationProgress = new StationProgress({
        userId,
        stationId,
        stationName,
        stage: parseInt(stage),
        isLit: true,
        questionId,
        score: score || 0
      });
    }

    await stationProgress.save();

    // 广播给所有客户端
    req.io.emit('stationLit', {
      userId,
      stationId,
      stationName,
      stage: parseInt(stage),
      userName: req.user.name,
      userGroup: req.user.group
    });

    res.json({
      success: true,
      data: stationProgress,
      message: `${stationName}站点已点亮！`
    });
  } catch (error) {
    console.error('点亮站点失败:', error);
    res.status(500).json({
      success: false,
      message: '点亮站点失败',
      error: error.message
    });
  }
});

/**
 * 获取所有用户的站点进度（教师视图）
 * GET /api/stations/all-progress
 */
router.get('/all-progress', auth, async (req, res) => {
  try {
    const { stage } = req.query;
    
    const query = {};
    if (stage !== undefined) {
      query.stage = parseInt(stage);
    }

    const progress = await StationProgress.find(query)
      .populate('userId', 'name group avatar')
      .sort({ stage: 1, stationId: 1, userId: 1 });

    // 按用户分组
    const progressByUser = {};
    progress.forEach(item => {
      const userId = item.userId._id.toString();
      if (!progressByUser[userId]) {
        progressByUser[userId] = {
          user: item.userId,
          stations: []
        };
      }
      progressByUser[userId].stations.push({
        stationId: item.stationId,
        stationName: item.stationName,
        stage: item.stage,
        isLit: item.isLit,
        litAt: item.litAt,
        score: item.score
      });
    });

    res.json({
      success: true,
      data: Object.values(progressByUser)
    });
  } catch (error) {
    console.error('获取所有进度失败:', error);
    res.status(500).json({
      success: false,
      message: '获取所有进度失败',
      error: error.message
    });
  }
});

/**
 * 重置用户站点进度
 * DELETE /api/stations/reset
 */
router.delete('/reset', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { stage } = req.body;

    const query = { userId };
    if (stage !== undefined) {
      query.stage = parseInt(stage);
    }

    await StationProgress.deleteMany(query);

    // 广播重置事件
    req.io.emit('stationsReset', {
      userId,
      stage: stage !== undefined ? parseInt(stage) : 'all',
      userName: req.user.name,
      userGroup: req.user.group
    });

    res.json({
      success: true,
      message: '站点进度已重置'
    });
  } catch (error) {
    console.error('重置站点进度失败:', error);
    res.status(500).json({
      success: false,
      message: '重置站点进度失败',
      error: error.message
    });
  }
});

/**
 * 获取站点统计信息
 * GET /api/stations/stats
 */
router.get('/stats', auth, async (req, res) => {
  try {
    const { stage } = req.query;
    
    const matchQuery = {};
    if (stage !== undefined) {
      matchQuery.stage = parseInt(stage);
    }

    const stats = await StationProgress.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: {
            stationId: '$stationId',
            stationName: '$stationName',
            stage: '$stage'
          },
          totalUsers: { $sum: 1 },
          litUsers: {
            $sum: {
              $cond: ['$isLit', 1, 0]
            }
          },
          averageScore: { $avg: '$score' }
        }
      },
      {
        $project: {
          stationId: '$_id.stationId',
          stationName: '$_id.stationName',
          stage: '$_id.stage',
          totalUsers: 1,
          litUsers: 1,
          litPercentage: {
            $multiply: [
              { $divide: ['$litUsers', '$totalUsers'] },
              100
            ]
          },
          averageScore: { $round: ['$averageScore', 2] }
        }
      },
      { $sort: { stage: 1, stationId: 1 } }
    ]);

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('获取站点统计失败:', error);
    res.status(500).json({
      success: false,
      message: '获取站点统计失败',
      error: error.message
    });
  }
});

module.exports = router;

