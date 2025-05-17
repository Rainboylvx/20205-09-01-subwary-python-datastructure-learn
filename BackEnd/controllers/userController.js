const User = require('../models/User');

/**
 * 获取当前用户信息
 * @route GET /api/users/me
 * @access Private
 */
exports.getCurrentUser = async (req, res) => {
  try {
    // req.user 来自 auth 中间件
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    res.json(user);
  } catch (err) {
    console.error(`获取当前用户失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
};

/**
 * 获取所有用户
 * @route GET /api/users
 * @access Private/Admin
 */
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error(`获取所有用户失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
};

/**
 * 更新当前用户信息
 * @route PUT /api/users/me
 * @access Private
 */
exports.updateCurrentUser = async (req, res) => {
  try {
    const { name, avatar, group } = req.body;
    
    // 构建更新对象
    const updateFields = {};
    if (name) updateFields.name = name;
    if (avatar) updateFields.avatar = avatar;
    if (group) updateFields.group = group;
    
    // 更新用户
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updateFields },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    res.json(user);
  } catch (err) {
    console.error(`更新当前用户失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
}; 