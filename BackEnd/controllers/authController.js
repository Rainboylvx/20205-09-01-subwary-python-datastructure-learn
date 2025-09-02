const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Group = require('../models/Group');
const config = require('../config/default');

// @desc    注册/登录用户
// @route   POST /api/auth/login
// @access  Public
// 需要的数据{name,group,avatar}
exports.login = async (req, res) => {
  try {
    const { name, group, avatar } = req.body;
    const ip = req.ip;

    if (!name || !group || !avatar) {
      return res.status(400).json({ msg: '请提供所有必填字段' });
    }

    // 不需要校验组名
    // if (!['audio', 'video', 'image', 'text'].includes(group)) {
    //   return res.status(400).json({ msg: '无效的组名' });
    // }

    // 查找或创建用户
    let user = await User.findOne({ name, group });

    if (!user) {
      // 用户不存在，创建新用户
      user = new User({
        name,
        group,
        avatar,
        ip,
        score: 0,
        currentStage: 1
      });

      await user.save();

      // 更新组成员数量
      await Group.findOneAndUpdate(
        { name: group },
        { $inc: { memberCount: 1 } },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    } else {
      // 用户存在，更新信息
      user.avatar = avatar;
      user.ip = ip;
      user.lastActivity = Date.now();
      await user.save();
    }

    // 生成JWT令牌
    const payload = {
      user: {
        id: user.id,
        name: user.name,
        group: user.group,
        avatar: user.avatar
      }
    };

    jwt.sign(
      payload,
      config.jwtSecret,
      { expiresIn: config.jwtExpire },
      (err, token) => {
        if (err) throw err;
        res.json({
          token,
          user: {
            id: user.id,
            name: user.name,
            group: user.group,
            avatar: user.avatar,
            score: user.score,
            currentStage: user.currentStage
          }
        });
      }
    );
    // 发送所有的数据,不需要jwt
    // res.json(user)
  } catch (err) {
    console.error(err.message);
    res.status(500).send('服务器错误');
  }
};

// @desc    获取当前用户信息
// @route   GET /api/auth/me
// @access  Private
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-__v');
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('服务器错误');
  }
}; 