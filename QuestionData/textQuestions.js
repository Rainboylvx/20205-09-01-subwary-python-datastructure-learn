/**
 * 文字组问题数据
 * 描述文字信息编码相关的问题
 */

const textQuestions = [
  {
    id: 'text-1',
    title: '字符编码标准',
    desc: '解释ASCII、Unicode和UTF-8三种字符编码标准的区别和关系。为什么互联网上UTF-8是最常用的编码方式？',
    need_teacher_check: true,
    group: 'text',
    baseScore: 5,
    tags: ['字符编码', 'Unicode']
  },
  {
    id: 'text-2',
    title: '中文编码演变',
    desc: '说明中文编码从GB2312到GBK再到GB18030的演变过程及其原因。这些编码与Unicode的关系是什么？',
    validate: (answer) => {
      const keywords = ['汉字', '编码', '字符集', '兼容性'];
      return keywords.some(keyword => answer.includes(keyword));
    },
    need_teacher_check: true,
    group: 'text',
    baseScore: 6,
    tags: ['中文编码', '汉字']
  },
  {
    id: 'text-3',
    title: '文本压缩算法',
    desc: '解释Huffman编码和LZ77压缩算法的基本原理。这些算法如何在ZIP、GZIP等压缩格式中应用？',
    need_teacher_check: true,
    group: 'text',
    baseScore: 8,
    tags: ['压缩算法', '无损压缩']
  },
  {
    id: 'text-4',
    title: '字体技术',
    desc: '比较点阵字体、矢量字体和OpenType字体的特点和应用场景。为什么现代系统几乎都使用矢量字体？',
    need_teacher_check: true,
    group: 'text',
    baseScore: 5,
    tags: ['字体技术', '矢量字体']
  },
  {
    id: 'text-5',
    title: '文本加密',
    desc: '解释常见的文本加密技术（如凯撒密码、替换密码、现代加密算法）的原理和特点。什么是对称加密和非对称加密？',
    need_teacher_check: true,
    group: 'text',
    baseScore: 7,
    tags: ['加密', '密码学']
  },
  {
    id: 'text-6',
    title: '自然语言处理基础',
    desc: '解释自然语言处理中的分词、词性标注和语义分析的基本概念。为什么中文分词比英文分词更复杂？',
    need_teacher_check: true,
    group: 'text',
    baseScore: 7,
    tags: ['NLP', '分词']
  },
  {
    id: 'text-7',
    title: '文本检索技术',
    desc: '解释倒排索引和全文检索的基本原理。为什么搜索引擎能够在海量文本中快速找到相关内容？',
    need_teacher_check: true,
    group: 'text',
    baseScore: 6,
    tags: ['检索', '索引']
  },
  {
    id: 'text-8',
    title: 'Base64编码',
    desc: '解释Base64编码的原理和用途。为什么在网络传输中常用Base64编码转换二进制数据？它有什么缺点？',
    need_teacher_check: true,
    group: 'text',
    baseScore: 5,
    tags: ['Base64', '编码转换']
  },
];

module.exports = textQuestions; 