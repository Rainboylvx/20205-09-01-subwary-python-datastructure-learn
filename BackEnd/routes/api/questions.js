const express = require('express');
const router = express.Router();
const questionController = require('../../controllers/questionController');
const auth = require('../../middlewares/auth');

// @route   POST /api/questions
// @desc    创建问题
// @access  Private
router.post('/', auth, questionController.createQuestion);

// @route   GET /api/questions
// @desc    获取问题列表
// @access  Public
router.get('/', questionController.getQuestions);

// @route   GET /api/questions/:id
// @desc    获取单个问题
// @access  Public
router.get('/:id', questionController.getQuestion);

// @route   POST /api/questions/:id/answer
// @desc    回答问题
// @access  Private
router.post('/:id/answer', auth, questionController.answerQuestion);

// @route   PUT /api/questions/:id/judge
// @desc    教师评判问题
// @access  Private (仅教师)
router.put('/:id/judge', auth, questionController.judgeQuestion);

// @route   GET /api/questions/:id/answer
// @desc    获取问题答案（教师端使用）
// @access  Private (仅教师)
router.get('/:id/answer', auth, questionController.getQuestionAnswer);

// @route   PUT /api/questions/:id/score
// @desc    更新问题分数（教师端使用）
// @access  Private (仅教师)
router.put('/:id/score', auth, questionController.updateQuestionScore);

module.exports = router; 