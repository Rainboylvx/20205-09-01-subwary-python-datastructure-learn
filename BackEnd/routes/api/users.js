const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/auth');
const userController = require('../../controllers/userController');

/**
 * @route   GET api/users/me
 * @desc    获取当前用户信息
 * @access  Private
 */
router.get('/me', auth, userController.getCurrentUser);

/**
 * @route   GET api/users
 * @desc    获取所有用户（管理员功能）
 * @access  Private/Admin
 */
router.get('/', auth, userController.getAllUsers);

/**
 * @route   PUT api/users/me
 * @desc    更新当前用户信息
 * @access  Private
 */
router.put('/me', auth, userController.updateCurrentUser);

module.exports = router; 