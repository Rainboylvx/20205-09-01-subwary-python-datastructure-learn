const Question = require('../models/Question');
const User = require('../models/User');
const Score = require('../models/Score');
const Group = require('../models/Group');
const config = require('../config/default');



const  createQuestionApi = async ({ title, description, group, stage, needTeacherCheck, baseScore, answeredBy,answer ,isReviewed = false }) => {
  const question = new Question({
    title,
    description,
    group,
    stage,
    needTeacherCheck,
    baseScore,
    answeredBy,
    answer: answer || '空',
    isReviewed
  });
  await question.save();
  return question;
}

exports.createQuestionApi = createQuestionApi
// @route   POST /api/questions
// @desc    创建问题
// @access  Private
//创建问题 ,问题卡片
exports.createQuestion = async (req, res) => {
  try {
    let answeredBy = req.user.id;
    const { title, description, group, stage, needTeacherCheck, baseScore,answer } = req.body;
    let isReviewed = false;
    if( req.body.isReviewed){
      isReviewed = true;
    }
    console.log('createQuestion logs:',{ title, description, group, stage, needTeacherCheck, baseScore, answeredBy ,answer,isReviewed})
    const question = await createQuestionApi({ title, description, group, stage, needTeacherCheck, baseScore, answeredBy ,answer,isReviewed});
    // if( isReviewed ===  true) {
    //   // 已经审核过了，不需要审核
    //   // 那么就给对应的用户增加分数
    //   const user = await Score.create({
    //     user: answeredBy,
    //     group: group,
    //     score: baseScore,
    //     type: 'answer',
    //     stage: stage,
    //     question: question._id // 此分数是对应哪一个问题
    //   });
    //   await user.save();
    // }

    const io = req.app.get('io');
    // 广播到教师端，通知前端调用API获取答案
    // 这个是通知教师端显示答案用的,所以不能在这里使用
    // io.emit('question:show-answer-response', { 
    //   questionId: question._id,
    //   group: question.group
    // });

    // 广播到教师端，通知前端刷新问题列表
    io.emit('question:update');
    
    res.status(200).json(question);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('服务器错误');
  }
};

// @desc    获取问题列表
// @route   GET /api/questions
// @access  Public
exports.getQuestions = async (req, res) => {
  try {
    const { group, stage, status } = req.query;
    
    // 构建查询条件
    const query = {};
    if (group) query.group = group;
    if (stage) query.stage = stage;
    if (status) query.status = status;
    console.log(`getQuestions: ${JSON.stringify(query)}`)
    
    const questions = await Question.find(query)
      .populate('answeredBy')
      .sort({ createdAt: -1 });
    console.log(`getQuestions: ${JSON.stringify(query)}`)
    return res.json(questions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('服务器错误');
  }
};

// @desc    获取单个问题
// @route   GET /api/questions/:id
// @access  Public
exports.getQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate('answeredBy', 'name avatar group');
    
    if (!question) {
      return res.status(404).json({ msg: '问题不存在' });
    }
    
    res.json(question);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: '问题不存在' });
    }
    res.status(500).send('服务器错误');
  }
};

// @desc    回答问题
// @route   POST /api/questions/:id/answer
// @access  Private
exports.answerQuestion = async (req, res) => {
  try {
    console.log("=========================================>>>>")
    const { id } = req.params;
    const { answer } = req.body;
    const userId = req.user.id;
    
    const question = await Question.findById(id);
    if (!question) {
      return res.status(404).json({ msg: '问题不存在' });
    }
    
    // 检查问题状态
    if (question.status !== 'active') {
      return res.status(400).json({ msg: '该问题无法回答' });
    }
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ msg: '用户不存在' });
    }
    
    // 检查用户组与问题组是否匹配
    if (question.group !== user.group) {
      return res.status(400).json({ 
        msg: `此问题只能由 ${question.group} 组的成员回答` 
      });
    }
    
    // 更新问题
    question.answer = answer;
    question.answeredBy = userId;
    question.status = question.needTeacherCheck ? 'pending' : 'completed';
    
    await question.save();
    
    // 如果不需要教师检查，直接加分
    if (!question.needTeacherCheck) {
      // 更新用户得分
      user.score += question.baseScore;
      await user.save();
      
      // 更新组得分
      await Group.findOneAndUpdate(
        { name: user.group },
        { $inc: { totalScore: question.baseScore } }
      );
      
      // 记录得分
      await Score.create({
        user: userId,
        group: user.group,
        question: question._id,
        score: question.baseScore,
        type: 'answer',
        stage: question.stage 
      });
    }
    
    res.json({ 
      success: true, 
      msg: question.needTeacherCheck ? 
        '回答已提交，等待教师确认' : 
        '回答正确，已获得分数',
      question
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('服务器错误');
  }
};

// @desc    教师评判问题
// @route   PUT /api/questions/:id/judge
// @access  Private (仅教师)
exports.judgeQuestion = async (req, res) => {
  const io = req.app.get('io');
  try {
    const { id } = req.params;
    const { status, scoreAdjustment = 0 } = req.body;
    
    // 验证状态
    if (!['completed', 'rejected'].includes(status)) {
      return res.status(400).json({ msg: '无效的状态值' });
    }
    
    const question = await Question.findById(id);
    if (!question) {
      return res.status(404).json({ msg: '问题不存在' });
    }
    
    // 检查问题是否处于待定状态
    if (question.status !== 'pending') {
      return res.status(400).json({ msg: '只能评判待定状态的问题' });
    }
    
    // 更新问题状态
    question.status = status;
    await question.save();
    
    // 如果接受回答，加分
    if (status === 'completed' && question.answeredBy) {
      const finalScore = question.baseScore + scoreAdjustment;
      
      // 更新用户得分
      await User.findByIdAndUpdate(
        question.answeredBy,
        { $inc: { score: finalScore } }
      );
      
      // 获取用户所在组
      const user = await User.findById(question.answeredBy);
      
      // 更新组得分
      await Group.findOneAndUpdate(
        { name: user.group },
        { $inc: { totalScore: finalScore } }
      );
      
      // 记录得分
      await Score.create({
        user: question.answeredBy,
        group: user.group,
        question: question._id,
        score: finalScore,
        type: 'answer',
        stage: question.stage,
        description: scoreAdjustment !== 0 ? 
          `基础分 ${question.baseScore} + 调整分 ${scoreAdjustment}` : 
          undefined
      });
    }
    // 广播到教师端，通知前端刷新问题列表
    io.emit('question:update');

    res.json({ 
      success: true, 
      msg: status === 'completed' ? '问题已接受并加分' : '问题已拒绝',
      question
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('服务器错误');
  }
};

// @desc    获取问题答案
// @route   GET /api/questions/:id/answer
// @access  Private (仅教师)
exports.getQuestionAnswer = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate('answeredBy', 'name avatar group');
    
    if (!question) {
      return res.status(404).json({ msg: '问题不存在' });
    }
    
    // 返回答案和问题信息
    res.json({
      questionId: question._id,
      title: question.title,
      answer: question.answer,
      group: question.group,
      answeredBy: question.answeredBy
    });
  } catch (err) {
    console.error('获取问题答案出错:', err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: '问题不存在' });
    }
    res.status(500).send('服务器错误');
  }
};

// @route   PUT /api/questions/:id/score
// @desc    更新问题分数（教师端使用）
// @access  Private (仅教师)
exports.updateQuestionScore = async (req, res) => {
  try {
    const { id } = req.params;
    const { baseScore, comment, isReviewed } = req.body;

    // 查找问题
    const question = await Question.findById(id);
    if (!question) {
      return res.status(404).json({ error: '问题未找到' });
    }

    // 更新问题分数和审核状态
    question.baseScore = baseScore;
    question.comment = comment || '';
    question.isReviewed = isReviewed !== undefined ? isReviewed : true;
    question.reviewedAt = new Date();
    // question.reviewedBy = req.user.id;

    await question.save();

    // 更新用户总分
    if (question.answeredBy) {
      const user = await User.findById(question.answeredBy);
      if (user) {
        // 重新计算用户总分
        const userQuestions = await Question.find({ 
          answeredBy: user._id, 
          isReviewed: true 
        });
        const totalScore = userQuestions.reduce((sum, q) => sum + (q.score || 0), 0);
        user.score = totalScore;
        await user.save();
      }
    }

    // 通知前端更新
    const io = req.app.get('io');
    if (io) {
      io.emit('question:update');
    }

    res.json({
      message: '分数更新成功',
      question: {
        id: question._id,
        score: question.score,
        comment: question.comment,
        isReviewed: question.isReviewed,
        reviewedAt: question.reviewedAt
      }
    });

  } catch (error) {
    console.error('UpdateQuestionScore error:', error);
    res.status(500).json({ error: '服务器错误' });
  }
}; 