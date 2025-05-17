/**
 * 声音组问题数据
 * 描述声音信息编码相关的问题
 */

const audioQuestions = [
  {
    id: 'audio-1',
    title: '声音编码的目标是什么？',
    desc: '声音编码的任务是将[模拟信号]转换为[数字信号]',
    need_teacher_check: true,
    group: 'audio',
    baseScore: 5,
    tags: ['采样率', '数字音频']
  },
  {
    id: 'audio-2',
    title: '声音编码的步骤是什么？',
    desc: '声音编码的一般过程可以分为[采样]-[量化]-[编码]三步',
    need_teacher_check: true,
    group: 'audio',
    baseScore: 5,
    tags: ['编码格式', '压缩']
  },
  {
    id: 'audio-3',
    title: '采样频率的相关知识',
    desc: '[采样]频率是指单位时间取样本点的个数，量化位数是指将所有采样点的振幅值量化为二进制数时所需要的二进制位个数。
采样频率越高，量化位数越大，数据量越大，声音效果越好（好/差），占用空间越大（大/小）',
    need_teacher_check: true,
    group: 'audio',
    baseScore: 5,
    tags: ['量化', '动态范围']
  },
  {
    id: 'audio-4',
    title: '声音大小的计算公式',
    desc: '[采样频率]*[量化位数]*声道数*时长/8',
    need_teacher_check: true,
    group: 'audio',
    baseScore: 8,
    tags: ['波形', '音色']
  },
  {
    id: 'audio-5',
    title: '阶段三探究分析',
    desc: '减少声音的采样频率，降低声音的量化位数，数字信号会丢失（丢失/增加）数据量，可能造成高频记忆点信息的缺失，从而降低声音的品质和传播力。因此，音频不适合（适合/不适合）过度压缩。',
    validate: (answer) => {
      // 简单验证，实际应用中可以更复杂
      return true;
    },
    need_teacher_check: false,
    group: 'audio',
    baseScore: 10,
    tags: ['压缩算法', '心理声学']
  },
  {
    id: 'audio-6',
    title: '挑选一首合适的背景音乐',
    desc: '为了加大本地文旅的宣传，我们选择了本地5A级景区八里河风景区的一些资料，请在以下几首音频中挑选一首合适的背景音乐来增强传播力。',
    need_teacher_check: true,
    group: 'audio',
    baseScore: 6,
    tags: ['声道', '空间音频']
  },
];

module.exports = audioQuestions; 