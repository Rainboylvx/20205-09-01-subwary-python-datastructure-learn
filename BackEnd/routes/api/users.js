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

/**
 * @route   POST api/users/add-score-all
 * @desc    给所有用户增加分数
 * @access  Private/Admin
 */
router.post('/add-score-all', auth, userController.addScoreToAllUsers);

/**
 * @route   POST api/users/:id/add-score
 * @desc    给特定用户增加分数
 * @access  Private/Admin
 */
router.post('/:id/add-score', auth, userController.addScoreToUser);

/** 
 * @route   POST api/users/:groupId/group-add-score
 * @desc    给特定组的用户增加分数
 * @access  Private/Admin
*/
router.post('/:groupId/group-add-score', auth, userController.addScoreToGroup);

module.exports = router; 