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
    const users = await User.find()
      .select('-password')
      .populate({
        path: 'questions',
        options: { sort: { createdAt: -1 } } // 按创建时间倒序排列
      });
    
      //计算每一个用户的总分
      users.forEach(user => {
          user.score += user.questions.reduce((sum, question) => sum + (question.isReviewed ? question.baseScore : 0), 0)
      })
      //debug 
      for (let user of users) {
        if( user.name == 'test1')
        console.log('getAllUsers users:', console.log(user))
      }
    res.json(users);
  } catch (err) {
    console.error(`获取所有用户失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
};

/**
 * 给所有用户加分
 * @route POST /api/users/add-score-all
 * @access Private/Admin
 */
exports.addScoreToAllUsers = async (req, res) => {
  try {
    const { points } = req.body;
    
    if (!points || typeof points !== 'number') {
      return res.status(400).json({ message: '请提供有效的分数' });
    }
    
    // 给所有用户加分
    const result = await User.updateMany(
      {}, // 空条件表示更新所有用户
      { $inc: { score: points } } // 使用$inc递增分数
    );
    
    // 获取更新后的用户列表
    const updatedUsers = await User.find().select('-password');
    
    // 广播更新事件，通知前端刷新
    const io = req.app.get('io');
    io.emit('question:update');
    
    res.json({ 
      message: `成功给所有用户增加了${points}分`,
      updatedCount: result.nModified,
      users: updatedUsers
    });
  } catch (err) {
    console.error(`给所有用户加分失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
};

/**
 * 给特定组的用户加分
 * @route POST /api/users/:groupId/group-add-score
 * @access Private/Admin
 */

exports.addScoreToGroup = async (req, res) => {
  try {
    const groupId = req.params.groupId;
    const { points } = req.body;
    
    if (!points || typeof points !== 'number') {
      return res.status(400).json({ message: '请提供有效的分数' });
    }
    
    // 给特定组的用户加分
    const result = await User.updateMany(
      { group: groupId+"" }, // 条件：组ID匹配
      { $inc: { score: points } } // 使用$inc递增分数
    );
    
    // 获取更新后的用户列表
    const updatedUsers = await User.find({ group: groupId }).select('-password');
    
    // 广播更新事件，通知前端刷新
    const io = req.app.get('io');
    io.emit('question:update');
    
    res.json({
      message: `成功给组 ${groupId} 的用户增加了${points}分`,
      updatedCount: result.nModified,
      users: updatedUsers
    });
  } catch (err) {
    console.error(`给组用户加分失败: ${err.message}`);
    res.status(500).json({ message: '服务器错误' });
  }
};

/**
 * 给特定用户加分
 * @route POST /api/users/:id/add-score
 * @access Private/Admin
 */
exports.addScoreToUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const { points } = req.body;
    
    if (!points || typeof points !== 'number') {
      return res.status(400).json({ message: '请提供有效的分数' });
    }
    
    // 更新用户分数
    const user = await User.findByIdAndUpdate(
      userId,
      { $inc: { score: points } }, // 递增分数
      { new: true } // 返回更新后的文档
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: '用户不存在' });
    }
    
    // 广播更新事件，通知前端刷新
    const io = req.app.get('io');
    io.emit('question:update');
    
    res.json({ 
      message: `成功给用户 ${user.name} 增加了${points}分`,
      user
    });
  } catch (err) {
    console.error(`给用户加分失败: ${err.message}`);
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