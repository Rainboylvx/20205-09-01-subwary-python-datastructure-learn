const Score = require('../models/Score');
const User = require('../models/User');

/**
 * 获取所有得分记录
 * @route GET /api/scores
 * @access Private
 */
exports.getAllScores = async (req, res) => {
  try {
    const scores = await Score.find()
      .populate('user', 'name avatar group')
      .sort({ createdAt: -1 });
    
    res.json(scores);
  } catch (err) {
    console.error(`获取得分记录失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
};

/**
 * 获取特定组的得分记录
 * @route GET /api/scores/group/:group
 * @access Private
 */
exports.getScoresByGroup = async (req, res) => {
  try {
    const { group } = req.params;
    
    // 获取该组的所有用户
    const users = await User.find({ group });
    const userIds = users.map(user => user._id);
    
    // 获取这些用户的得分记录
    const scores = await Score.find({ user: { $in: userIds } })
      .populate('user', 'name avatar group')
      .sort({ createdAt: -1 });
    
    res.json(scores);
  } catch (err) {
    console.error(`获取组得分记录失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
};

/**
 * 获取特定用户的得分记录
 * @route GET /api/scores/user/:userId
 * @access Private
 */
exports.getScoresByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const scores = await Score.find({ user: userId })
      .populate('user', 'name avatar group')
      .sort({ createdAt: -1 });
    
    res.json(scores);
  } catch (err) {
    console.error(`获取用户得分记录失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
};

/**
 * 更新得分记录
 * @route PUT /api/scores/:id
 * @access Private/Admin
 */
exports.updateScore = async (req, res) => {
  try {
    const { id } = req.params;
    const { points, comment } = req.body;
    
    // 构建更新对象
    const updateFields = {};
    if (points !== undefined) updateFields.points = points;
    if (comment) updateFields.comment = comment;
    
    // 更新得分记录
    const score = await Score.findByIdAndUpdate(
      id,
      { $set: updateFields },
      { new: true }
    ).populate('user', 'name avatar group');
    
    if (!score) {
      return res.status(404).json({ message: '得分记录不存在' });
    }
    
    res.json(score);
  } catch (err) {
    console.error(`更新得分记录失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
}; 