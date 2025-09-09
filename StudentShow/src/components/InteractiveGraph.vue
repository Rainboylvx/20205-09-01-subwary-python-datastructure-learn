<template>
  <div class="interactive-graph-container">
    <div class="graph-header">
      <h3>交互式地铁网络图</h3>
      <div class="graph-instructions">
        <p><strong>操作说明：</strong></p>
        <ul>
          <li>点击两个站点创建连线</li>
          <li>点击连线可以删除它</li>
          <li>观察图的结构变化</li>
        </ul>
      </div>
      <div class="graph-stats">
        <span class="stat-item">节点数: {{ nodes.length }}</span>
        <span class="stat-item">边数: {{ edges.length }}</span>
        <span class="stat-item">连通分量: {{ connectedComponents }}</span>
      </div>
    </div>
    
    <div class="graph-controls">
      <el-button @click="resetGraph" type="warning" size="small">
        <i class="el-icon-refresh"></i>
        重置图
      </el-button>
      <el-button @click="generateRandomGraph" type="info" size="small">
        <i class="el-icon-magic-stick"></i>
        随机生成
      </el-button>
      <el-button @click="clearAllEdges" type="danger" size="small">
        <i class="el-icon-delete"></i>
        清空连线
      </el-button>
    </div>

    <div class="selection-info" v-if="selectedNodes.length > 0">
      <p>已选择: {{ selectedNodes.map(id => getNodeName(id)).join(' → ') }}</p>
      <p v-if="selectedNodes.length === 1" class="hint">请选择第二个站点来创建连线</p>
    </div>

    <div class="debug-info" v-if="selectedNodes.length === 0">
      <p class="debug-text">点击任意站点开始创建连线</p>
    </div>

    <div ref="cytoscapeContainer" class="cytoscape-container"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import cytoscape from 'cytoscape'

// 响应式数据
const cytoscapeContainer = ref(null)
const cy = ref(null)
const selectedNodes = ref([])
const nodes = ref([])
const edges = ref([])

// 地铁站点数据
const stationData = [
  { id: 'southwest', name: '西南枢纽', x: 100, y: 200, color: '#FF6B6B' },
  { id: 'chaoqiang', name: '超强街', x: 300, y: 150, color: '#4ECDC4' },
  { id: 'silicon', name: '硅谷大街', x: 500, y: 200, color: '#45B7D1' },
  { id: 'people', name: '人民广场', x: 350, y: 350, color: '#96CEB4' },
  { id: 'tech_park', name: '科技园', x: 200, y: 100, color: '#FFA07A' },
  { id: 'university', name: '大学城', x: 450, y: 100, color: '#98D8C8' },
  { id: 'airport', name: '机场', x: 600, y: 300, color: '#F7DC6F' },
  { id: 'downtown', name: '市中心', x: 250, y: 250, color: '#BB8FCE' }
]

// 计算连通分量数量
const connectedComponents = computed(() => {
  if (!cy.value) return 0
  
  const visited = new Set()
  let components = 0
  
  const dfs = (nodeId) => {
    if (visited.has(nodeId)) return
    visited.add(nodeId)
    
    const node = cy.value.getElementById(nodeId)
    const neighbors = node.neighborhood().nodes()
    
    neighbors.forEach(neighbor => {
      dfs(neighbor.id())
    })
  }
  
  nodes.value.forEach(node => {
    if (!visited.has(node.id)) {
      dfs(node.id)
      components++
    }
  })
  
  return components
})

// 获取节点名称
const getNodeName = (nodeId) => {
  const station = stationData.find(s => s.id === nodeId)
  return station ? station.name : nodeId
}

// 初始化图
const initGraph = () => {
  if (!cytoscapeContainer.value) return
  
  // 初始化节点数据
  nodes.value = stationData.map(station => ({
    data: {
      id: station.id,
      label: station.name,
      color: station.color
    },
    position: { x: station.x, y: station.y }
  }))
  
  edges.value = []
  
  // 创建 Cytoscape 实例
  cy.value = cytoscape({
    container: cytoscapeContainer.value,
    elements: [...nodes.value, ...edges.value],
    style: [
      {
        selector: 'node',
        style: {
          'background-color': 'data(color)',
          'label': 'data(label)',
          'width': 60,
          'height': 60,
          'text-valign': 'center',
          'text-halign': 'center',
          'color': '#fff',
          'font-size': '12px',
          'font-weight': 'bold',
          'text-wrap': 'wrap',
          'text-max-width': '80px',
          'border-width': 3,
          'border-color': '#fff',
          'box-shadow': '0 4px 8px rgba(0,0,0,0.3)'
        }
      },
      {
        selector: 'node:selected',
        style: {
          'border-color': '#FFD700',
          'border-width': 5,
          'box-shadow': '0 0 20px #FFD700'
        }
      },
      {
        selector: 'edge',
        style: {
          'width': 4,
          'line-color': '#1E88E5',
          'target-arrow-color': '#1E88E5',
          'target-arrow-shape': 'triangle',
          'curve-style': 'bezier',
          'opacity': 0.8,
          'label': 'data(weight)',
          'font-size': '10px',
          'color': '#666',
          'text-background-color': '#fff',
          'text-background-opacity': 0.8,
          'text-background-padding': '2px'
        }
      },
      {
        selector: 'edge:hover',
        style: {
          'line-color': '#FF6B6B',
          'target-arrow-color': '#FF6B6B',
          'width': 6,
          'opacity': 1
        }
      }
    ],
    layout: {
      name: 'preset'
    },
    userZoomingEnabled: true,
    userPanningEnabled: true,
    boxSelectionEnabled: false
  })
  
  // 添加事件监听
  addEventListeners()
}

// 添加事件监听器
const addEventListeners = () => {
  if (!cy.value) return
  
  // 清除之前的事件监听器
  cy.value.removeAllListeners()
  
  // 节点点击事件
  cy.value.on('tap', 'node', function(event) {
    event.stopPropagation() // 防止事件冒泡
    const nodeId = event.target.id()
    console.log('Node clicked:', nodeId)
    handleNodeClick(nodeId)
  })
  
  // 边点击事件
  cy.value.on('tap', 'edge', function(event) {
    event.stopPropagation() // 防止事件冒泡
    const edge = event.target
    console.log('Edge clicked:', edge.id())
    handleEdgeClick(edge)
  })
  
  // 空白区域点击，清除选择
  cy.value.on('tap', function(event) {
    if (event.target === cy.value) {
      console.log('Background clicked, clearing selection')
      clearSelection()
    }
  })
}

// 处理节点点击
const handleNodeClick = (nodeId) => {
  console.log('handleNodeClick called with:', nodeId)
  console.log('Current selected nodes:', selectedNodes.value)
  
  if (selectedNodes.value.includes(nodeId)) {
    // 如果节点已选中，取消选择
    console.log('Deselecting node:', nodeId)
    selectedNodes.value = selectedNodes.value.filter(id => id !== nodeId)
    cy.value.getElementById(nodeId).unselect()
  } else if (selectedNodes.value.length === 0) {
    // 第一个节点选择
    console.log('Selecting first node:', nodeId)
    selectedNodes.value = [nodeId]
    cy.value.getElementById(nodeId).select()
  } else if (selectedNodes.value.length === 1) {
    // 第二个节点选择，创建边
    console.log('Selecting second node and creating edge:', nodeId)
    selectedNodes.value.push(nodeId)
    cy.value.getElementById(nodeId).select()
    
    // 创建边
    createEdge(selectedNodes.value[0], selectedNodes.value[1])
    
    // 清除选择
    setTimeout(() => {
      clearSelection()
    }, 500) // 延迟清除，让用户看到选择效果
  } else {
    // 重新开始选择
    console.log('Restarting selection with node:', nodeId)
    clearSelection()
    selectedNodes.value = [nodeId]
    cy.value.getElementById(nodeId).select()
  }
}

// 处理边点击
const handleEdgeClick = (edge) => {
  const edgeId = edge.id()
  const source = edge.source().data('label')
  const target = edge.target().data('label')
  
  ElMessage.info(`删除连线: ${source} ↔ ${target}`)
  
  // 删除边
  edge.remove()
  
  // 更新边数据
  edges.value = edges.value.filter(e => e.data.id !== edgeId)
}

// 创建边
const createEdge = (sourceId, targetId) => {
  const edgeId = `${sourceId}-${targetId}`
  
  // 检查边是否已存在
  if (edges.value.some(e => 
    (e.data.source === sourceId && e.data.target === targetId) ||
    (e.data.source === targetId && e.data.target === sourceId)
  )) {
    ElMessage.warning('这两个站点之间已经有连线了！')
    return
  }
  
  const sourceName = getNodeName(sourceId)
  const targetName = getNodeName(targetId)
  
  // 计算距离作为权重
  const sourcePos = cy.value.getElementById(sourceId).position()
  const targetPos = cy.value.getElementById(targetId).position()
  const distance = Math.sqrt(
    Math.pow(sourcePos.x - targetPos.x, 2) + 
    Math.pow(sourcePos.y - targetPos.y, 2)
  )
  const weight = Math.round(distance / 50) // 简化的权重计算
  
  const newEdge = {
    data: {
      id: edgeId,
      source: sourceId,
      target: targetId,
      weight: weight
    }
  }
  
  // 添加到图中
  cy.value.add(newEdge)
  
  // 更新边数据
  edges.value.push(newEdge)
  
  ElMessage.success(`创建连线: ${sourceName} ↔ ${targetName} (权重: ${weight})`)
}

// 清除选择
const clearSelection = () => {
  console.log('Clearing selection')
  selectedNodes.value = []
  if (cy.value) {
    cy.value.nodes().unselect()
  }
}

// 重置图
const resetGraph = () => {
  if (!cy.value) return
  
  clearSelection()
  edges.value = []
  cy.value.edges().remove()
  
  // 重新添加事件监听器
  addEventListeners()
  
  ElMessage.info('图已重置')
}

// 清空所有连线
const clearAllEdges = () => {
  if (!cy.value) return
  
  edges.value = []
  cy.value.edges().remove()
  clearSelection()
  
  // 重新添加事件监听器
  addEventListeners()
  
  ElMessage.info('所有连线已清空')
}

// 随机生成图
const generateRandomGraph = () => {
  if (!cy.value) return
  
  clearAllEdges()
  
  const nodeIds = nodes.value.map(n => n.data.id)
  const numEdges = Math.floor(Math.random() * 8) + 3 // 3-10条边
  
  for (let i = 0; i < numEdges; i++) {
    const source = nodeIds[Math.floor(Math.random() * nodeIds.length)]
    const target = nodeIds[Math.floor(Math.random() * nodeIds.length)]
    
    if (source !== target) {
      createEdge(source, target)
    }
  }
  
  // 重新添加事件监听器
  addEventListeners()
  
  ElMessage.success('随机图生成完成！')
}

// 组件生命周期
onMounted(() => {
  console.log('InteractiveGraph mounted')
  setTimeout(() => {
    initGraph()
  }, 100) // 稍微延迟初始化，确保DOM完全准备好
})

onUnmounted(() => {
  console.log('InteractiveGraph unmounted')
  if (cy.value) {
    cy.value.removeAllListeners()
    cy.value.destroy()
    cy.value = null
  }
})

// 暴露方法给父组件
defineExpose({
  resetGraph,
  clearAllEdges,
  generateRandomGraph,
  getGraphData: () => ({
    nodes: nodes.value,
    edges: edges.value
  })
})
</script>

<style scoped>
.interactive-graph-container {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.graph-header {
  text-align: center;
  margin-bottom: 20px;
}

.graph-header h3 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.graph-instructions {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  border-left: 4px solid #409eff;
  margin-bottom: 15px;
}

.graph-instructions p {
  margin: 0 0 8px 0;
  font-weight: 600;
  color: #2c3e50;
}

.graph-instructions ul {
  margin: 0;
  padding-left: 20px;
  color: #5a6c7d;
}

.graph-instructions li {
  margin-bottom: 4px;
}

.graph-stats {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 15px;
}

.stat-item {
  background: #e7f4ff;
  color: #409eff;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 14px;
  font-weight: 500;
}

.graph-controls {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.selection-info {
  min-height: 100px;
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  color: #856404;
  padding: 10px;
  border-radius: 6px;
  margin-bottom: 15px;
  text-align: center;
}

.selection-info p {
  margin: 0;
  font-weight: 500;
}

.selection-info .hint {
  font-size: 12px;
  opacity: 0.8;
  margin-top: 4px;
}

.debug-info {
  min-height: 100px;
  background: #e8f4fd;
  border: 1px solid #b3d8ff;
  color: #1976d2;
  padding: 8px;
  border-radius: 6px;
  margin-bottom: 15px;
  text-align: center;
}

.debug-text {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
}

.cytoscape-container {
  width: 100%;
  height: 500px;
  border: 2px solid #e1e8ed;
  border-radius: 8px;
  background: #f8f9fa;
  position: relative;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .interactive-graph-container {
    padding: 15px;
  }
  
  .graph-controls {
    flex-wrap: wrap;
  }
  
  .graph-stats {
    flex-direction: column;
    gap: 8px;
  }
  
  .cytoscape-container {
    height: 400px;
  }
}
</style>
