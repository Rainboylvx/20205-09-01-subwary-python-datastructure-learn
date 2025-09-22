// 地铁站点和题目数据统一管理文件

export const lightNodeColor = '#409eff'
export const unlightNodeColor = '#ccc'

export const defaultStationNodesStyle = {
  // 'background-color': '#409eff',
  'background-color': unlightNodeColor,
  'label': 'data(label)',
  'shape': 'ellipse',
  'text-valign': 'bottom',
  'text-halign': 'center',
  'color': '#000',
  'font-size': '20px',
  // 'font-weight': 'bold',
  'width': '40px',
  'height': '40px',
  'border-width': '1px',
  // 'border-color': '#2c3e50',
  'text-wrap': 'wrap',
  'text-max-width': '50px',
  // 6. (可选) 调整标签与节点之间的间距
  'text-margin-y': '5px'
}

export const defaultStationNodesLineStyle = {
  'width': 3,
  'line-color': '#c0c0c0',
  'target-arrow-color': '#67c23a',
  // 'target-arrow-shape': 'none',
  'curve-style': 'straight'
}


// 站点节点数据 - 根据网络图布局更新位置
export const stationNodes = [
  // 最左下角 - 超强街
  {
    data: {
      id: 'station-chaoqiang',
      label: '超强街'
    },
    position: { x: 50, y: 450 }
  },
  // 左侧中部 - 硅谷广场
  {
    data: {
      id: 'station-guigu',
      label: '硅谷广场',
    },
    position: { x: 200, y: 350 },
  },
  // 左上方 - 电台街
  {
    data: {
      id: 'station-diantai',
      label: '电台街'
    },
    position: { x: 300, y: 200 }
  },
  // 顶部中央 - 人民广场
  {
    data: {
      id: 'station-renmin',
      label: '人民广场'
    },
    position: { x: 450, y: 50 }
  },
  // 右上方 - 卫星广场
  {
    data: {
      id: 'station-weixing',
      label: '卫星广场'
    },
    position: { x: 450, y: 180 }
  },
  // 中央 - 市政府
  {
    data: {
      id: 'station-shizhengfu',
      label: '市政府'
    },
    position: { x: 450, y: 300 }
  },
  // 右侧中部 - 华庆路
  {
    data: {
      id: 'station-huaqing',
      label: '华庆路'
    },
    position: { x: 450, y: 430 }
  },
  // 右侧上方 - 职业学校
  {
    data: {
      id: 'station-zhiye',
      label: '职业学校'
    },
    position: { x: 650, y: 250 }
  },
  // 最右侧 - 长影世纪城
  {
    data: {
      id: 'station-changying',
      label: '长影世纪城'
    },
    position: { x: 830, y: 530 }
  },
  // 右下方 - 福祉大路
  {
    data: {
      id: 'station-fuzhi',
      label: '福祉大路'
    },
    position: { x: 650, y: 450 }
  }
]

// 5号线连接数据 (超强街 -> 硅谷广场 -> 电台街 -> 人民广场)
export const stationNodesLine1 = [
  {
    data: {
      id: 'edge-line1-1',
      source: 'station-chaoqiang',
      target: 'station-guigu'
    }
  },
  {
    data: {
      id: 'edge-line1-2',
      source: 'station-guigu',
      target: 'station-diantai'
    }
  },
  {
    data: {
      id: 'edge-line1-3',
      source: 'station-diantai',
      target: 'station-renmin'
    }
  }
]

// 1号线连接数据 (人民广场 -> 卫星广场 -> 市政府 -> 华庆路)
export const stationNodesLine2 = [
  {
    data: {
      id: 'edge-line2-1',
      source: 'station-renmin',
      target: 'station-weixing'
    }
  },
  {
    data: {
      id: 'edge-line2-2',
      source: 'station-weixing',
      target: 'station-shizhengfu'
    }
  },
  {
    data: {
      id: 'edge-line2-3',
      source: 'station-shizhengfu',
      target: 'station-huaqing'
    }
  }
]

// 3号线连接数据 (电台街 -> 卫星广场 -> 职业学校 -> 长影世纪城)
export const stationNodesLine3 = [
  {
    data: {
      id: 'edge-line3-1',
      source: 'station-diantai',
      target: 'station-weixing'
    }
  },
  {
    data: {
      id: 'edge-line3-2',
      source: 'station-weixing',
      target: 'station-zhiye'
    }
  },
  {
    data: {
      id: 'edge-line3-3',
      source: 'station-zhiye',
      target: 'station-changying'
    }
  }
]

// 6号线连接数据 (硅谷广场 -> 华庆路 -> 福祉大路 -> 长影世纪城)
export const stationNodesLine4 = [
  {
    data: {
      id: 'edge-line4-1',
      source: 'station-guigu',
      target: 'station-huaqing'
    }
  },
  {
    data: {
      id: 'edge-line4-2',
      source: 'station-huaqing',
      target: 'station-fuzhi'
    }
  },
  {
    data: {
      id: 'edge-line4-3',
      source: 'station-fuzhi',
      target: 'station-changying'
    }
  }
]

// 站点ID到名称的映射
export const stationIdToName = {
  'station-chaoqiang': '超强街',
  'station-guigu': '硅谷广场',
  'station-diantai': '电台街',
  'station-renmin': '人民广场',
  'station-weixing': '卫星广场',
  'station-shizhengfu': '市政府',
  'station-huaqing': '华庆路',
  'station-zhiye': '职业学校',
  'station-changying': '长影世纪城',
  'station-fuzhi': '福祉大路'
}

// 站点名称到ID的映射
export const stationNameToId = {
  '超强街': 'station-chaoqiang',
  '硅谷广场': 'station-guigu',
  '电台街': 'station-diantai',
  '人民广场': 'station-renmin',
  '卫星广场': 'station-weixing',
  '市政府': 'station-shizhengfu',
  '华庆路': 'station-huaqing',
  '职业学校': 'station-zhiye',
  '长影世纪城': 'station-changying',
  '福祉大路': 'station-fuzhi'
}

// Stage1 - 站点建立题目数据
export const stage1GroupsData = {
  1: {
    lineName: '5号线',
    lineShape: '/ 向左倾斜的一条直线',
    stations: ['超强街', '硅谷广场', '电台街', '人民广场'],
    questions: [
      {
        id: 'q1',
        title: '站点名数据类型',
        question: '为5号线"超强街"建立数字站点，在计算机内存储时，站点名"超强街"可以选择（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'C',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        id: 'q2',
        title: '距离数据类型',
        question: '为5号线"硅谷广场"建立数字站点，在计算机内存储时，距离下一站的距离5.8（KM）可以使用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'B',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        id: 'q3',
        title: 'ID编号数据类型',
        question: '为5号线"电台街"建立数字站点，在计算机内存储时，站点ID编号103可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'A',
        explanation: 'ID编号是整数，应该使用整型存储'
      },
      {
        id: 'q4',
        title: '换乘站数据类型',
        question: '为5号线"人民广场"建立数字站点，在计算机内存储时，是否为换乘站"是"或"否"可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'D',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      }
    ]
  },
  2: {
    lineName: '1号线',
    lineShape: '| 垂直直线',
    stations: ['人民广场', '卫星广场', '市政府', '华庆路'],
    questions: [
      {
        id: 'q1',
        title: '站点名数据类型',
        question: '为1号线"人民广场"建立数字站点，在计算机内存储时，站点名"人民广场"可以选择（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'C',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        id: 'q2',
        title: '距离数据类型',
        question: '为1号线"卫星广场"建立数字站点，在计算机内存储时，距离下一站的距离4.2（KM）可以使用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'B',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        id: 'q3',
        title: 'ID编号数据类型',
        question: '为1号线"市政府"建立数字站点，在计算机内存储时，站点ID编号105可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'A',
        explanation: 'ID编号是整数，应该使用整型存储'
      },
      {
        id: 'q4',
        title: '换乘站数据类型',
        question: '为1号线"华庆路"建立数字站点，在计算机内存储时，是否为换乘站"是"或"否"可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'D',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      }
    ]
  },
  3: {
    lineName: '3号线',
    lineShape: '-- 水平直线',
    stations: ['电台街', '卫星广场', '职业学校', '长影世纪城'],
    questions: [
      {
        id: 'q1',
        title: '站点名数据类型',
        question: '为3号线"电台街"建立数字站点，在计算机内存储时，站点名"电台街"可以选择（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'C',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        id: 'q2',
        title: '距离数据类型',
        question: '为3号线"卫星广场"建立数字站点，在计算机内存储时，距离下一站的距离2.7（KM）可以使用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'B',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        id: 'q3',
        title: 'ID编号数据类型',
        question: '为3号线"职业学校"建立数字站点，在计算机内存储时，站点ID编号108可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'A',
        explanation: 'ID编号是整数，应该使用整型存储'
      },
      {
        id: 'q4',
        title: '换乘站数据类型',
        question: '为3号线"长影世纪城"建立数字站点，在计算机内存储时，是否为换乘站"是"或"否"可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'D',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      }
    ]
  },
  4: {
    lineName: '6号线',
    lineShape: '-- 水平直线',
    stations: ['硅谷广场', '华庆路', '福祉大路', '长影世纪城'],
    questions: [
      {
        id: 'q1',
        title: '站点名数据类型',
        question: '为6号线"硅谷广场"建立数字站点，在计算机内存储时，站点名"硅谷广场"可以选择（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'C',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        id: 'q2',
        title: '距离数据类型',
        question: '为6号线"华庆路"建立数字站点，在计算机内存储时，距离下一站的距离3.1（KM）可以使用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'B',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        id: 'q3',
        title: 'ID编号数据类型',
        question: '为6号线"福祉大路"建立数字站点，在计算机内存储时，站点ID编号109可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'A',
        explanation: 'ID编号是整数，应该使用整型存储'
      },
      {
        id: 'q4',
        title: '换乘站数据类型',
        question: '为6号线"长影世纪城"建立数字站点，在计算机内存储时，是否为换乘站"是"或"否"可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'D',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      }
    ]
  }
}

// Stage2 - 站点和线路管理题目数据
export const stage2GroupsData = {
  1: {
    lineName: '5号线',
    stations: ['超强街', '硅谷广场', '电台街', '人民广场'],
    questions: [
      {
        id: 'q1',
        title: '站点管理',
        question: '"超强街"站有多条数据，name="超强街"，id_number=101，to_next_distance=2.2，is_transfer=False，如果我想将这些数据整合形成这个站点的综合数据，当我想查询这个站点的相关属性时，可以在这个数据集里找到对应的答案，如查找name关键词，就可以查询到"超强街"这个值，可以用哪种数据集管理方式？',
        example: 'name="超强街", id_number=101, to_next_distance=2.2, is_transfer=False',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'A',
        explanation: '字典（Dict）最适合存储站点的多个特征，因为它使用键值对的形式，可以通过特征名（如"name"、"id_number"）直接访问对应的值，结构清晰，便于管理和查找。'
      },
      {
        id: 'q2',
        title: '线路管理',
        question: '当一条线路上存在多个站点时，我想把这些站点按照首站到末站的既定顺序进行整理，如5号线按照"超强街、硅谷广场、电台街、人民广场"这样的顺序，可以选择什么数据集管理方式？',
        example: '["超强街", "硅谷广场", "电台街", "人民广场"]',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'B',
        explanation: '列表（List）最适合存储地铁线路的站点顺序，因为站点有明确的先后顺序关系，列表保持元素的插入顺序，支持按索引访问，便于表示从起点到终点的线性路径。'
      }
    ]
  },
  2: {
    lineName: '1号线',
    stations: ['人民广场', '卫星广场', '市政府', '华庆路'],
    questions: [
      {
        id: 'q1',
        title: '站点管理',
        question: '"人民广场"站有多条数据，name="人民广场"，id_number=104，to_next_distance=4.3，is_transfer=True，如果我想将这些数据整合形成这个站点的综合数据，当我想查询这个站点的相关属性时，可以在这个数据集里找到对应的答案，如查找name关键词，就可以查询到"人民广场"这个值，可以用哪种数据集管理方式？',
        example: 'name="人民广场", id_number=104, to_next_distance=4.3, is_transfer=True',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'A',
        explanation: '字典（Dict）最适合存储站点的多个特征，因为它使用键值对的形式，可以通过特征名（如"name"、"id_number"）直接访问对应的值，结构清晰，便于管理和查找。'
      },
      {
        id: 'q2',
        title: '线路管理',
        question: '当一条线路上存在多个站点时，我想把这些站点按照首站到末站的既定顺序进行整理，如1号线按照"人民广场、卫星广场、市政府、华庆路"这样的顺序，可以选择什么数据集管理方式？',
        example: '["人民广场", "卫星广场", "市政府", "华庆路"]',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'B',
        explanation: '列表（List）最适合存储地铁线路的站点顺序，因为站点有明确的先后顺序关系，列表保持元素的插入顺序，支持按索引访问，便于表示从起点到终点的线性路径。'
      }
    ]
  },
  3: {
    lineName: '3号线',
    stations: ['电台街', '卫星广场', '职业学校', '长影世纪城'],
    questions: [
      {
        id: 'q1',
        title: '站点管理',
        question: '"电台街"站有多条数据，name="电台街"，id_number=103，to_next_distance=3.7，is_transfer=True，如果我想将这些数据整合形成这个站点的综合数据，当我想查询这个站点的相关属性时，可以在这个数据集里找到对应的答案，如查找name关键词，就可以查询到"电台街"这个值，可以用哪种数据集管理方式？',
        example: 'name="电台街", id_number=103, to_next_distance=3.7, is_transfer=True',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'A',
        explanation: '字典（Dict）最适合存储站点的多个特征，因为它使用键值对的形式，可以通过特征名（如"name"、"id_number"）直接访问对应的值，结构清晰，便于管理和查找。'
      },
      {
        id: 'q2',
        title: '线路管理',
        question: '当一条线路上存在多个站点时，我想把这些站点按照首站到末站的既定顺序进行整理，如3号线按照"电台街、卫星广场、职业学校、长影世纪城"这样的顺序，可以选择什么数据集管理方式？',
        example: '["电台街", "卫星广场", "职业学校", "长影世纪城"]',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'B',
        explanation: '列表（List）最适合存储地铁线路的站点顺序，因为站点有明确的先后顺序关系，列表保持元素的插入顺序，支持按索引访问，便于表示从起点到终点的线性路径。'
      }
    ]
  },
  4: {
    lineName: '6号线',
    stations: ['硅谷广场', '华庆路', '福祉大路', '长影世纪城'],
    questions: [
      {
        id: 'q1',
        title: '站点管理',
        question: '"长影世纪城"站有多条数据，name="长影世纪城"，id_number=110，to_next_distance=3.4，is_transfer=True，如果我想将这些数据整合形成这个站点的综合数据，当我想查询这个站点的相关属性时，可以在这个数据集里找到对应的答案，如查找name关键词，就可以查询到"长影世纪城"这个值，可以用哪种数据集管理方式？',
        example: 'name="长影世纪城", id_number=110, to_next_distance=3.4, is_transfer=True',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'A',
        explanation: '字典（Dict）最适合存储站点的多个特征，因为它使用键值对的形式，可以通过特征名（如"name"、"id_number"）直接访问对应的值，结构清晰，便于管理和查找。'
      },
      {
        id: 'q2',
        title: '线路管理',
        question: '当一条线路上存在多个站点时，我想把这些站点按照首站到末站的既定顺序进行整理，如6号线按照"硅谷广场、华庆路、福祉大路、长影世纪城"这样的顺序，可以选择什么数据集管理方式？',
        example: '["硅谷广场", "华庆路", "福祉大路", "长影世纪城"]',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'B',
        explanation: '列表（List）最适合存储地铁线路的站点顺序，因为站点有明确的先后顺序关系，列表保持元素的插入顺序，支持按索引访问，便于表示从起点到终点的线性路径。'
      }
    ]
  }
}

// Stage3 - 交通网络形成数据
export const stage3AllGroupsData = [
  {
    lineName: '5号线',
    stations: ['超强街', '硅谷广场', '电台街', '人民广场']
  },
  {
    lineName: '1号线',
    stations: ['人民广场', '卫星广场', '市政府', '华庆路']
  },
  {
    lineName: '3号线',
    stations: ['电台街', '卫星广场', '职业学校', '长影世纪城']
  },
  {
    lineName: '6号线',
    stations: ['硅谷广场', '华庆路', '福祉大路', '长影世纪城']
  }
]

// 获取所有不重复的站点列表
export const getAllStations = () => {
  return stationNodes.map(node => node.data.label).sort()
}

// 根据站点名称获取节点数据
export const getStationNodeByName = (stationName) => {
  return stationNodes.find(node => node.data.label === stationName)
}

// 根据站点ID获取节点数据
export const getStationNodeById = (stationId) => {
  return stationNodes.find(node => node.data.id === stationId)
}

// 获取指定线路的所有边数据
export const getLineEdges = (lineNumber) => {
  if(typeof lineNumber === 'string') {
    lineNumber = parseInt(lineNumber)
  }
  switch (lineNumber) {
    case 1: return stationNodesLine1
    case 2: return stationNodesLine2
    case 3: return stationNodesLine3
    case 4: return stationNodesLine4
    default: return []
  }
}

// 获取所有线路的边数据
export const getAllLineEdges = () => {
  return [
    ...stationNodesLine1,
    ...stationNodesLine2,
    ...stationNodesLine3,
    ...stationNodesLine4
  ]
}

// 通用的数据类型选项
export const dataTypeOptions = [
  { value: 'int', label: '整型int', description: '用于存储整数' },
  { value: 'float', label: '浮点型float', description: '用于存储小数' },
  { value: 'string', label: '字符串型string', description: '用于存储文本' },
  { value: 'bool', label: '布尔型bool', description: '用于存储真假值' },
  { value: 'none', label: '空值None', description: '用于表示空值' }
]

// 数据管理方式选项
export const dataManagementOptions = [
  { value: 'A', label: 'A 字典', description: '键值对映射，直接访问' },
  { value: 'B', label: 'B 列表', description: '有序集合，适合顺序访问' },
  { value: 'C', label: 'C 元组', description: '不可变序列，适合固定数据' },
  { value: 'D', label: 'D 集合', description: '无序不重复集合，快速查找' }
]

// 辅助函数：根据组别获取Stage1数据
export const getStage1GroupData = (groupNumber) => {
  return stage1GroupsData[groupNumber] || stage1GroupsData[1]
}

// 辅助函数：根据组别获取Stage2数据
export const getStage2GroupData = (groupNumber) => {
  return stage2GroupsData[groupNumber] || stage2GroupsData[1]
}

// 辅助函数：获取Stage3所有组数据
export const getStage3AllGroupsData = () => {
  return stage3AllGroupsData
}

// Cytoscape.js 辅助函数

// 获取指定组的Cytoscape元素（节点+边）
export const getCytoscapeElementsForGroup = (groupNumber) => {
  const groupData = getStage1GroupData(groupNumber)
  const elements = []

  // 添加该组的站点节点
  groupData.stations.forEach(stationName => {
    const stationNode = getStationNodeByName(stationName)
    if (stationNode) {
      elements.push(stationNode)
    }
  })

  // 添加该组的连接边
  const lineEdges = getLineEdges(groupNumber)
  console.log('lineEdges',lineEdges)
  elements.push(...lineEdges)

  return elements
}

// 获取所有站点的Cytoscape元素（用于Stage3）
export const getAllCytoscapeElements = () => {
  // 深拷贝，避免 Cytoscape 在拖拽后写回到原始对象，导致 reset 后位置不复原
  return stationNodes.map(n => ({
    data: { ...n.data },
    position: n.position ? { ...n.position } : undefined
  }))
}

// 根据组别获取布局配置
export const getLayoutConfigForGroup = (groupNumber) => {
  const groupData = getStage1GroupData(groupNumber)
  const positions = {}

  groupData.stations.forEach(stationName => {
    const stationNode = getStationNodeByName(stationName)
    if (stationNode) {
      positions[stationNode.data.id] = stationNode.position
    }
  })

  return {
    name: 'preset',
    positions: positions
  }
}