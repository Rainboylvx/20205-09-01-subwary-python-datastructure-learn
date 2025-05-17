const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/auth');
const scoreController = require('../../controllers/scoreController');

/**
 * @route   GET api/scores
 * @desc    获取所有得分记录
 * @access  Private
 */
router.get('/', auth, scoreController.getAllScores);

/**
 * @route   GET api/scores/group/:group
 * @desc    获取特定组的得分记录
 * @access  Private
 */
router.get('/group/:group', auth, scoreController.getScoresByGroup);

/**
 * @route   GET api/scores/user/:userId
 * @desc    获取特定用户的得分记录
 * @access  Private
 */
router.get('/user/:userId', auth, scoreController.getScoresByUser);

/**
 * @route   PUT api/scores/:id
 * @desc    更新得分记录
 * @access  Private/Admin
 */
router.put('/:id', auth, scoreController.updateScore);

module.exports = router; 