/**
 * 数据结构相关问题数据
 * 用于地铁站点学习系统
 */

// 阶段一：数据类型选择题
const stage1Questions = [
  {
    id: 'stage1_group1',
    title: '小组1：西南枢纽站数据类型选择',
    description: '为5号线"西南枢纽"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
    group: 1,
    stage: 1,
    stationName: '西南枢纽',
    stationId: 'station_001',
    questionType: 'data_type_selection',
    features: [
      {
        key: 'name',
        label: '站点名',
        correctAnswer: 'string',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        key: 'distance',
        label: '距离下一站的距离（KM）',
        correctAnswer: 'float',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        key: 'isTransfer',
        label: '是否为换乘站',
        correctAnswer: 'bool',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      },
      {
        key: 'capacity',
        label: '最大客流数',
        correctAnswer: 'int',
        explanation: '客流数是整数，应该使用整型存储'
      },
      {
        key: 'id',
        label: '站点ID编号',
        correctAnswer: 'int',
        explanation: 'ID编号通常是整数，应该使用整型存储'
      }
    ],
    baseScore: 20,
    needTeacherCheck: false,
    autoGrade: true
  },
  {
    id: 'stage1_group2',
    title: '小组2：超强街站数据类型选择',
    description: '为5号线"超强街"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
    group: 2,
    stage: 1,
    stationName: '超强街',
    stationId: 'station_002',
    questionType: 'data_type_selection',
    features: [
      {
        key: 'name',
        label: '站点名',
        correctAnswer: 'string',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        key: 'distance',
        label: '距离下一站的距离（KM）',
        correctAnswer: 'float',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        key: 'isTransfer',
        label: '是否为换乘站',
        correctAnswer: 'bool',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      },
      {
        key: 'capacity',
        label: '最大客流数',
        correctAnswer: 'int',
        explanation: '客流数是整数，应该使用整型存储'
      },
      {
        key: 'id',
        label: '站点ID编号',
        correctAnswer: 'int',
        explanation: 'ID编号通常是整数，应该使用整型存储'
      }
    ],
    baseScore: 20,
    needTeacherCheck: false,
    autoGrade: true
  },
  {
    id: 'stage1_group3',
    title: '小组3：硅谷广场站数据类型选择',
    description: '为5号线"硅谷广场"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
    group: 3,
    stage: 1,
    stationName: '硅谷广场',
    stationId: 'station_005',
    questionType: 'data_type_selection',
    features: [
      {
        key: 'name',
        label: '站点名',
        correctAnswer: 'string',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        key: 'distance',
        label: '距离下一站的距离（KM）',
        correctAnswer: 'float',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        key: 'isTransfer',
        label: '是否为换乘站',
        correctAnswer: 'bool',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      },
      {
        key: 'capacity',
        label: '最大客流数',
        correctAnswer: 'int',
        explanation: '客流数是整数，应该使用整型存储'
      },
      {
        key: 'id',
        label: '站点ID编号',
        correctAnswer: 'int',
        explanation: 'ID编号通常是整数，应该使用整型存储'
      }
    ],
    baseScore: 20,
    needTeacherCheck: false,
    autoGrade: true
  },
  {
    id: 'stage1_group4',
    title: '小组4：人民广场站数据类型选择',
    description: '为5号线"人民广场"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
    group: 4,
    stage: 1,
    stationName: '人民广场',
    stationId: 'station_007',
    questionType: 'data_type_selection',
    features: [
      {
        key: 'name',
        label: '站点名',
        correctAnswer: 'string',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        key: 'distance',
        label: '距离下一站的距离（KM）',
        correctAnswer: 'float',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        key: 'isTransfer',
        label: '是否为换乘站',
        correctAnswer: 'bool',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      },
      {
        key: 'capacity',
        label: '最大客流数',
        correctAnswer: 'int',
        explanation: '客流数是整数，应该使用整型存储'
      },
      {
        key: 'id',
        label: '站点ID编号',
        correctAnswer: 'int',
        explanation: 'ID编号通常是整数，应该使用整型存储'
      }
    ],
    baseScore: 20,
    needTeacherCheck: false,
    autoGrade: true
  }
]

// 阶段二：数据管理方式选择题
const stage2Questions = [
  {
    id: 'stage2_all',
    title: '数据管理方式选择',
    description: '要建立完整5号线的路线信息，从西南枢纽站到东大街站，可以选择用什么样的数据管理（组合）方式存储整个线路的所有站点信息？',
    group: 'all',
    stage: 2,
    questionType: 'data_management_selection',
    options: [
      { value: 'int', label: 'A 整型int', isCorrect: false },
      { value: 'float', label: 'B 浮点型float', isCorrect: false },
      { value: 'string', label: 'C 字符串型string', isCorrect: false },
      { value: 'bool', label: 'D 布尔型bool', isCorrect: false },
      { value: 'null', label: 'E 空值None', isCorrect: false },
      { value: 'dict', label: 'F 字典', isCorrect: true },
      { value: 'tuple', label: 'G 元组', isCorrect: false },
      { value: 'list', label: 'H 列表', isCorrect: true }
    ],
    correctAnswers: ['list', 'dict'],
    bestAnswer: 'list',
    explanation: {
      list: '列表是存储地铁站点信息的最佳选择，因为站点有固定的顺序关系，支持按索引访问，可以动态增删，保持数据的顺序性和连续性。',
      dict: '字典也可以作为辅助结构，用于根据站点名快速查找站点信息，实现O(1)时间复杂度的查找。',
      overall: '地铁线路是典型的线性结构，最适合用列表来管理。字典可以作为辅助结构提高查找效率。'
    },
    baseScore: 25,
    needTeacherCheck: false,
    autoGrade: true
  }
]

// 阶段三：路线逻辑分析题
const stage3Questions = [
  {
    id: 'stage3_route1',
    title: '目的地路径分析',
    description: '在"超强街"进站，乘坐5号线往"东大街"方向，会经过哪些站点？',
    group: 'all',
    stage: 3,
    questionType: 'route_analysis',
    options: [
      { 
        value: 'A', 
        label: '越达路→安新路→硅谷广场→工农大路→人民广场→大经路→东大街',
        isCorrect: true 
      },
      { 
        value: 'B', 
        label: '超强街→工农大路→人民广场→东大街',
        isCorrect: false 
      },
      { 
        value: 'C', 
        label: '越达路→硅谷广场→人民广场→东大街',
        isCorrect: false 
      },
      { 
        value: 'D', 
        label: '安新路→工农大路→大经路→东大街',
        isCorrect: false 
      }
    ],
    correctAnswer: 'A',
    explanation: '从超强街到东大街，需要按照5号线的站点顺序依次经过所有中间站点。这体现了线性数据结构的顺序访问特性。',
    baseScore: 15,
    needTeacherCheck: false,
    autoGrade: true
  },
  {
    id: 'stage3_route2',
    title: '相邻站点查询',
    description: '在"超强街"进站，乘坐5号线可能去往的下一站是？',
    group: 'all',
    stage: 3,
    questionType: 'route_analysis',
    options: [
      { 
        value: 'A', 
        label: '西南枢纽 或 越达路',
        isCorrect: true 
      },
      { 
        value: 'B', 
        label: '只能是越达路',
        isCorrect: false 
      },
      { 
        value: 'C', 
        label: '只能是西南枢纽',
        isCorrect: false 
      },
      { 
        value: 'D', 
        label: '人民广场 或 工农大路',
        isCorrect: false 
      }
    ],
    correctAnswer: 'A',
    explanation: '超强街站位于西南枢纽和越达路之间，可以向两个方向行驶。这体现了图结构中节点的多方向连接特性。',
    baseScore: 15,
    needTeacherCheck: false,
    autoGrade: true
  },
  {
    id: 'stage3_route3',
    title: '换乘可达性分析',
    description: '在"超强街"进站，乘坐5号线能否到达"卫星广场"站？',
    group: 'all',
    stage: 3,
    questionType: 'route_analysis',
    options: [
      { 
        value: 'A', 
        label: '可以直达',
        isCorrect: false 
      },
      { 
        value: 'B', 
        label: '需要在人民广场换乘1号线',
        isCorrect: true 
      },
      { 
        value: 'C', 
        label: '无法到达',
        isCorrect: false 
      },
      { 
        value: 'D', 
        label: '需要换乘两次',
        isCorrect: false 
      }
    ],
    correctAnswer: 'B',
    explanation: '卫星广场站在1号线上，从5号线出发需要在人民广场站换乘。这体现了图结构中的路径搜索和换乘算法。',
    baseScore: 15,
    needTeacherCheck: false,
    autoGrade: true
  },
  {
    id: 'stage3_structure',
    title: '逻辑结构类型判断',
    description: '站点之间的逻辑联系属于那种结构？',
    group: 'all',
    stage: 3,
    questionType: 'structure_analysis',
    options: [
      { 
        value: 'set', 
        label: 'A 集合结构',
        isCorrect: false 
      },
      { 
        value: 'linear', 
        label: 'B 线性结构',
        isCorrect: false 
      },
      { 
        value: 'tree', 
        label: 'C 树形结构',
        isCorrect: false 
      },
      { 
        value: 'graph', 
        label: 'D 图形结构',
        isCorrect: true 
      }
    ],
    correctAnswer: 'graph',
    explanation: '地铁网络是典型的图形结构，因为：1）存在多条线路；2）站点间有复杂连接关系；3）存在换乘站；4）可以有多种路径到达同一目的地；5）不是简单的线性关系，而是网状结构。',
    baseScore: 20,
    needTeacherCheck: false,
    autoGrade: true
  }
]

// 知识点映射
const knowledgeMapping = {
  '数组': {
    description: '数组是最基本的线性数据结构，元素在内存中连续存储',
    characteristics: [
      '支持随机访问（通过索引）',
      '元素类型相同',
      '大小固定（静态数组）或可变（动态数组）',
      '内存连续，缓存友好'
    ],
    timeComplexity: {
      access: 'O(1)',
      search: 'O(n)',
      insertion: 'O(n)',
      deletion: 'O(n)'
    },
    applications: ['站点顺序存储', '索引快速访问', '批量数据处理']
  },
  '链表': {
    description: '链表是一种动态的线性数据结构，通过指针连接节点',
    characteristics: [
      '动态分配内存',
      '插入删除高效',
      '不支持随机访问',
      '需要额外存储指针'
    ],
    timeComplexity: {
      access: 'O(n)',
      search: 'O(n)', 
      insertion: 'O(1)',
      deletion: 'O(1)'
    },
    applications: ['动态站点管理', '频繁插入删除操作', '不确定数据量场景']
  },
  '树': {
    description: '树是一种分层的数据结构，有根节点和子节点的层次关系',
    characteristics: [
      '分层结构',
      '每个节点有唯一路径到根',
      '支持快速查找（二叉搜索树）',
      '递归结构'
    ],
    timeComplexity: {
      access: 'O(log n)',
      search: 'O(log n)',
      insertion: 'O(log n)',
      deletion: 'O(log n)'
    },
    applications: ['换乘路径规划', '分层线路管理', '快速查找站点']
  },
  '图': {
    description: '图是最复杂的数据结构，由顶点和边组成，可以表示复杂的关系',
    characteristics: [
      '顶点和边的集合',
      '可以有环',
      '支持有向和无向',
      '可以表示复杂网络关系'
    ],
    timeComplexity: {
      access: 'O(V + E)',
      search: 'O(V + E)',
      insertion: 'O(1)',
      deletion: 'O(V + E)'
    },
    applications: ['地铁网络建模', '最短路径算法', '网络分析']
  }
}

// 合并所有问题
const allDataStructureQuestions = [
  ...stage1Questions,
  ...stage2Questions,
  ...stage3Questions
]

// 按阶段分组
const questionsByStage = {
  1: stage1Questions,
  2: stage2Questions,
  3: stage3Questions
}

// 按组分组（阶段一专用）
const questionsByGroup = {
  1: stage1Questions.filter(q => q.group === 1),
  2: stage1Questions.filter(q => q.group === 2),
  3: stage1Questions.filter(q => q.group === 3),
  4: stage1Questions.filter(q => q.group === 4)
}

module.exports = {
  stage1Questions,
  stage2Questions,
  stage3Questions,
  allDataStructureQuestions,
  questionsByStage,
  questionsByGroup,
  knowledgeMapping
}
