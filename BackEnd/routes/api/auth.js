const express = require('express');
const router = express.Router();
const authController = require('../../controllers/authController');
const auth = require('../../middlewares/auth');

// @route   POST /api/auth/login
// @desc    注册/登录用户
// @access  Public
router.post('/login', authController.login);

// @route   GET /api/auth/me
// @desc    获取当前用户信息
// @access  Private
router.get('/me', auth, authController.getCurrentUser);

module.exports = router; 