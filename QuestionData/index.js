/**
 * 问题数据集中导出文件
 * 用于统一导出所有组的问题数据
 */

const audioQuestions = require('./audioQuestions');
const videoQuestions = require('./videoQuestions');
const imageQuestions = require('./imageQuestions');
const textQuestions = require('./textQuestions');
const defaultQuestions = require('./default');

// 合并所有问题
const allQuestions = [
  ...audioQuestions,
  ...videoQuestions,
  ...imageQuestions,
  ...textQuestions,
  ...defaultQuestions
];

// 按组分类的问题
const questionsByGroup = {
  audio: audioQuestions,
  video: videoQuestions,
  image: imageQuestions,
  text: textQuestions,
  default: defaultQuestions
};

// 按ID索引的问题
const questionsById = allQuestions.reduce((acc, question) => {
  acc[question.id] = question;
  return acc;
}, {});

module.exports = {
  allQuestions,
  questionsByGroup,
  questionsById,
  audioQuestions,
  videoQuestions,
  imageQuestions,
  textQuestions,
  defaultQuestions
}; 