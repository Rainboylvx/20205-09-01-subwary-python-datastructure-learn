/**
 * 图像组问题数据
 * 描述图像信息编码相关的问题
 */

const imageQuestions = [
  {
    id: 'image-1',
    title: '图像色彩模型',
    desc: '解释RGB、CMYK和HSV三种色彩模型的区别和应用场景。为什么印刷行业使用CMYK而显示设备使用RGB？',
    need_teacher_check: true,
    group: 'image',
    baseScore: 5,
    tags: ['色彩模型', '色彩空间']
  },
  {
    id: 'image-2',
    title: '图像分辨率与DPI',
    desc: '解释图像分辨率、DPI和PPI的概念及其关系。为什么同样尺寸的图像，用于打印需要比显示屏更高的分辨率？',
    validate: (answer) => {
      const keywords = ['打印', '像素密度', '物理尺寸', '分辨率'];
      return keywords.some(keyword => answer.includes(keyword));
    },
    need_teacher_check: true,
    group: 'image',
    baseScore: 6,
    tags: ['分辨率', 'DPI']
  },
  {
    id: 'image-3',
    title: '图像压缩格式',
    desc: '比较JPEG、PNG、WebP和AVIF四种图像格式的特点、压缩原理和适用场景。为什么网页开发中需要根据内容选择不同的图像格式？',
    need_teacher_check: true,
    group: 'image',
    baseScore: 7,
    tags: ['图像格式', '压缩']
  },
  {
    id: 'image-4',
    title: '图像位深度',
    desc: '解释8位、16位和32位图像的区别。在图像处理中，为什么有时需要使用高位深的图像进行编辑？',
    need_teacher_check: true,
    group: 'image',
    baseScore: 6,
    tags: ['位深', '色彩精度']
  },
  {
    id: 'image-5',
    title: '图像滤镜原理',
    desc: '解释常见图像滤镜（如高斯模糊、锐化、边缘检测）的数学原理。卷积核在图像处理中的作用是什么？',
    need_teacher_check: true,
    group: 'image',
    baseScore: 8,
    tags: ['滤镜', '卷积']
  },
  {
    id: 'image-6',
    title: '矢量图与位图',
    desc: '比较矢量图（SVG）和位图（如JPEG、PNG）的原理和特点。为什么Logo设计通常使用矢量格式而照片使用位图格式？',
    need_teacher_check: true,
    group: 'image',
    baseScore: 5,
    tags: ['矢量图', '位图']
  },
  {
    id: 'image-7',
    title: '图像色彩校正',
    desc: '解释图像白平衡、色温和伽马校正的原理和重要性。如何通过直方图来分析和调整图像的曝光和对比度？',
    need_teacher_check: true,
    group: 'image',
    baseScore: 7,
    tags: ['色彩校正', '直方图']
  },
];

module.exports = imageQuestions; 