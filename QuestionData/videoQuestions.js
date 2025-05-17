/**
 * 视频组问题数据
 * 描述视频信息编码相关的问题
 */

const videoQuestions = [
  {
    id: 'video-1',
    title: '视频分辨率与清晰度',
    desc: '解释视频分辨率、像素密度与视觉清晰度的关系。为什么4K视频（3840×2160）比1080p视频（1920×1080）更清晰？',
    need_teacher_check: true,
    group: 'video',
    baseScore: 5,
    tags: ['分辨率', '清晰度']
  },
  {
    id: 'video-2',
    title: '视频编码格式',
    desc: '比较H.264、H.265(HEVC)和VP9三种视频编码格式的特点和效率。为什么H.265能在保持相同画质的情况下，比H.264节省约50%的带宽？',
    need_teacher_check: true,
    group: 'video',
    baseScore: 8,
    tags: ['编码格式', '压缩效率']
  },
  {
    id: 'video-3',
    title: '视频帧率与流畅度',
    desc: '电影通常使用24fps，而游戏追求60fps甚至更高，请解释不同帧率对观感的影响，以及为什么不同应用场景需要不同的帧率。',
    validate: (answer) => {
      const keywords = ['流畅度', '运动模糊', '电影感', '响应', '延迟'];
      return keywords.some(keyword => answer.includes(keyword));
    },
    need_teacher_check: true,
    group: 'video',
    baseScore: 6,
    tags: ['帧率', '流畅度']
  },
  {
    id: 'video-4',
    title: '视频色彩空间与位深',
    desc: '解释RGB和YUV色彩空间的区别，以及8位、10位、12位色彩深度对视频质量的影响。为什么专业视频制作常用更高的位深？',
    need_teacher_check: true,
    group: 'video',
    baseScore: 7,
    tags: ['色彩空间', '位深']
  },
  {
    id: 'video-5',
    title: '视频压缩原理',
    desc: '解释视频压缩中的I帧、P帧和B帧的概念，以及它们如何协同工作来减少视频文件大小。',
    need_teacher_check: true,
    group: 'video',
    baseScore: 8,
    tags: ['关键帧', '压缩原理']
  },
  {
    id: 'video-6',
    title: '视频流技术',
    desc: '比较HLS、DASH和RTMP三种常见的视频流技术的特点和应用场景。为什么大多数视频网站转向了HLS和DASH？',
    need_teacher_check: true,
    group: 'video',
    baseScore: 7,
    tags: ['流媒体', '传输协议']
  },
  {
    id: 'video-7',
    title: '视频质量评估',
    desc: '解释PSNR和SSIM两种常用的视频质量评估指标的原理和区别。为什么主观评价有时比客观指标更重要？',
    need_teacher_check: true,
    group: 'video',
    baseScore: 6,
    tags: ['质量评估', '感知质量']
  },
  {
    id: 'video-8',
    title: '视频特效与转场',
    desc: '解释常见视频特效（如色彩校正、模糊、锐化）的数字实现原理，以及如何通过算法实现平滑的视频转场效果。',
    need_teacher_check: true,
    group: 'video',
    baseScore: 8,
    tags: ['特效', '转场', '图像处理']
  }
];

module.exports = videoQuestions; 