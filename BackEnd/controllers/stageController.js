const User = require('../models/User');
const Group = require('../models/Group');
const config = require('../config/default');

// @desc    设置当前阶段
// @route   PUT /api/stages/current
// @access  Private (仅教师)
exports.setCurrentStage = async (req, res) => {
  try {
    const { stage } = req.body;
    
    // 验证阶段值
    if (!stage || stage < 1 || stage > config.stages.totalStages) {
      return res.status(400).json({ 
        msg: `阶段值必须在1-${config.stages.totalStages}之间` 
      });
    }

    // 更新所有用户的当前阶段
    await User.updateMany({}, { currentStage: stage });
    
    // 更新所有组的当前阶段
    await Group.updateMany({}, { currentStage: stage });

    res.json({ 
      success: true, 
      msg: `成功将所有用户和组的阶段更新为${stage}` 
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('服务器错误');
  }
};

// @desc    获取当前阶段信息
// @route   GET /api/stages/current
// @access  Public
exports.getCurrentStage = async (req, res) => {
  try {
    // 通过查询一个组来获取当前阶段
    // 假设所有组的阶段是一致的
    const group = await Group.findOne({}).select('currentStage');
    
    // 如果没有组，返回默认阶段
    const currentStage = group ? group.currentStage : config.stages.defaultStage;
    console.log('getCurrentStage', currentStage)
    
    res.json({ currentStage });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('服务器错误');
  }
};

// @desc    设置特定用户的阶段
// @route   PUT /api/stages/user/:userId
// @access  Private (仅教师)
exports.setUserStage = async (req, res) => {
  try {
    const { userId } = req.params;
    const { stage } = req.body;

    // 验证阶段值
    if (!stage || stage < 1 || stage > config.stages.totalStages) {
      return res.status(400).json({ 
        msg: `阶段值必须在1-${config.stages.totalStages}之间` 
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }

    user.currentStage = stage;
    await user.save();

    res.json({ 
      success: true, 
      msg: `成功将用户 ${user.name} 的阶段更新为${stage}`,
      user
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('服务器错误');
  }
}; 