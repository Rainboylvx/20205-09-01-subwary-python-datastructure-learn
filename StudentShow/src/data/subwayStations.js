/**
 * 长春地铁5号线站点数据
 * 包含站点的基本信息和位置坐标，用于可视化展示
 */

// 长春地铁5号线站点列表
export const changchunLine5Stations = [
  {
    id: 'station_001',
    name: '西南枢纽',
    nameEn: 'Southwest Hub',
    position: { x: 100, y: 300 },
    stationType: '换乘站',
    isTransfer: true,
    distanceToNext: 2.3,
    maxCapacity: 10000,
    stationId: '2016001',
    dataTypes: {
      name: 'string',      // 站点名
      distance: 'float',   // 距离下一站的距离
      isTransfer: 'bool',  // 是否为换乘站
      capacity: 'int',     // 最大客流数
      id: 'int'           // 站点ID编号
    },
    knowledge: '数组',
    knowledgeDetail: '数组的基本概念和特性',
    isLit: false,
    group: 1
  },
  {
    id: 'station_002', 
    name: '超强街',
    nameEn: 'Chaoqiang Street',
    position: { x: 200, y: 300 },
    stationType: '普通站',
    isTransfer: false,
    distanceToNext: 1.8,
    maxCapacity: 8000,
    stationId: '2016002',
    dataTypes: {
      name: 'string',
      distance: 'float', 
      isTransfer: 'bool',
      capacity: 'int',
      id: 'int'
    },
    knowledge: '数组',
    knowledgeDetail: '数组的内存存储结构',
    isLit: false,
    group: 2
  },
  {
    id: 'station_003',
    name: '越达路',
    nameEn: 'Yueda Road',
    position: { x: 300, y: 300 },
    stationType: '普通站',
    isTransfer: false,
    distanceToNext: 2.1,
    maxCapacity: 7500,
    stationId: '2016003',
    dataTypes: {
      name: 'string',
      distance: 'float',
      isTransfer: 'bool', 
      capacity: 'int',
      id: 'int'
    },
    knowledge: '数组',
    knowledgeDetail: '数组的时间复杂度分析',
    isLit: false,
    group: 3
  },
  {
    id: 'station_004',
    name: '安新路',
    nameEn: 'Anxin Road',
    position: { x: 400, y: 280 },
    stationType: '普通站',
    isTransfer: false,
    distanceToNext: 1.9,
    maxCapacity: 6800,
    stationId: '2016004',
    dataTypes: {
      name: 'string',
      distance: 'float',
      isTransfer: 'bool',
      capacity: 'int',
      id: 'int'
    },
    knowledge: '链表',
    knowledgeDetail: '单链表、双链表、循环链表',
    isLit: false,
    group: 4
  },
  {
    id: 'station_005',
    name: '硅谷广场',
    nameEn: 'Silicon Valley Square',
    position: { x: 500, y: 260 },
    stationType: '重要站',
    isTransfer: false,
    distanceToNext: 2.5,
    maxCapacity: 12000,
    stationId: '2016005',
    dataTypes: {
      name: 'string',
      distance: 'float',
      isTransfer: 'bool',
      capacity: 'int',
      id: 'int'
    },
    knowledge: '链表',
    knowledgeDetail: '链表 vs 数组的优缺点对比',
    isLit: false,
    group: 1
  },
  {
    id: 'station_006',
    name: '工农大路',
    nameEn: 'Gongnong Avenue',
    position: { x: 600, y: 240 },
    stationType: '普通站',
    isTransfer: false,
    distanceToNext: 1.7,
    maxCapacity: 9000,
    stationId: '2016006',
    dataTypes: {
      name: 'string',
      distance: 'float',
      isTransfer: 'bool',
      capacity: 'int',
      id: 'int'
    },
    knowledge: '树',
    knowledgeDetail: '二叉树的基本概念',
    isLit: false,
    group: 2
  },
  {
    id: 'station_007',
    name: '人民广场',
    nameEn: 'People\'s Square',
    position: { x: 700, y: 220 },
    stationType: '换乘站',
    isTransfer: true,
    distanceToNext: 2.2,
    maxCapacity: 15000,
    stationId: '2016007',
    dataTypes: {
      name: 'string',
      distance: 'float',
      isTransfer: 'bool',
      capacity: 'int',
      id: 'int'
    },
    knowledge: '树',
    knowledgeDetail: '树的遍历算法',
    isLit: false,
    group: 3
  },
  {
    id: 'station_008',
    name: '大经路',
    nameEn: 'Dajing Road',
    position: { x: 800, y: 200 },
    stationType: '普通站',
    isTransfer: false,
    distanceToNext: 1.6,
    maxCapacity: 8500,
    stationId: '2016008',
    dataTypes: {
      name: 'string',
      distance: 'float',
      isTransfer: 'bool',
      capacity: 'int',
      id: 'int'
    },
    knowledge: '图',
    knowledgeDetail: '图的基本概念和表示方法',
    isLit: false,
    group: 4
  },
  {
    id: 'station_009',
    name: '东大桥',
    nameEn: 'East Bridge',
    position: { x: 900, y: 180 },
    stationType: '终点站',
    isTransfer: false,
    distanceToNext: 0,
    maxCapacity: 10000,
    stationId: '2016009',
    dataTypes: {
      name: 'string',
      distance: 'float',
      isTransfer: 'bool',
      capacity: 'int',
      id: 'int'
    },
    knowledge: '图',
    knowledgeDetail: '图的遍历算法 (DFS, BFS)',
    isLit: false,
    group: 1
  }
]

// 数据类型选项
export const dataTypeOptions = [
  { value: 'int', label: 'A 整型int', description: '用于存储整数值，如站点ID、客流量' },
  { value: 'float', label: 'B 浮点型float', description: '用于存储小数值，如距离' },
  { value: 'string', label: 'C 字符串型string', description: '用于存储文本，如站点名称' },
  { value: 'bool', label: 'D 布尔型bool', description: '用于存储真假值，如是否换乘站' },
  { value: 'null', label: 'E 空值None', description: '表示空值或无数据' }
]

// 数据管理方式选项
export const dataManagementOptions = [
  { value: 'int', label: 'A 整型int' },
  { value: 'float', label: 'B 浮点型float' },
  { value: 'string', label: 'C 字符串型string' },
  { value: 'bool', label: 'D 布尔型bool' },
  { value: 'null', label: 'E 空值None' },
  { value: 'dict', label: 'F 字典' },
  { value: 'tuple', label: 'G 元组' },
  { value: 'list', label: 'H 列表' }
]

// 逻辑结构选项
export const logicStructureOptions = [
  { value: 'set', label: 'A 集合结构' },
  { value: 'linear', label: 'B 线性结构' },
  { value: 'tree', label: 'C 树形结构' },
  { value: 'graph', label: 'D 图形结构' }
]

// 按知识点分组的站点
export const stationsByKnowledge = {
  '数组': changchunLine5Stations.filter(station => station.knowledge === '数组'),
  '链表': changchunLine5Stations.filter(station => station.knowledge === '链表'),
  '树': changchunLine5Stations.filter(station => station.knowledge === '树'),
  '图': changchunLine5Stations.filter(station => station.knowledge === '图')
}

// 按小组分组的站点
export const stationsByGroup = {
  1: changchunLine5Stations.filter(station => station.group === 1),
  2: changchunLine5Stations.filter(station => station.group === 2),
  3: changchunLine5Stations.filter(station => station.group === 3),
  4: changchunLine5Stations.filter(station => station.group === 4)
}

// 获取站点的连接关系（用于构建图）
export const getStationConnections = () => {
  const connections = []
  for (let i = 0; i < changchunLine5Stations.length - 1; i++) {
    connections.push({
      source: changchunLine5Stations[i].id,
      target: changchunLine5Stations[i + 1].id,
      distance: changchunLine5Stations[i].distanceToNext
    })
  }
  return connections
}

export default {
  changchunLine5Stations,
  dataTypeOptions,
  dataManagementOptions,
  logicStructureOptions,
  stationsByKnowledge,
  stationsByGroup,
  getStationConnections
}

