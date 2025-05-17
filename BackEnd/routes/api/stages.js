const express = require('express');
const router = express.Router();
const stageController = require('../../controllers/stageController');
const auth = require('../../middlewares/auth');

// @route   GET /api/stages/current
// @desc    获取当前阶段信息
// @access  Public
router.get('/current', stageController.getCurrentStage);

// @route   PUT /api/stages/current
// @desc    设置当前阶段
// @access  Private (仅教师)
router.put('/current', auth, stageController.setCurrentStage);

// @route   PUT /api/stages/user/:userId
// @desc    设置特定用户的阶段
// @access  Private (仅教师)
router.put('/user/:userId', auth, stageController.setUserStage);

module.exports = router; 