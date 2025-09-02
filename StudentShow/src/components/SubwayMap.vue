<template>
  <div class="subway-map-container">
    <div class="map-header">
      <h3 class="map-title">长春地铁5号线</h3>
      <div class="map-legend">
        <div class="legend-item">
          <div class="legend-dot unlit"></div>
          <span>未点亮</span>
        </div>
        <div class="legend-item">
          <div class="legend-dot lit"></div>
          <span>已点亮</span>
        </div>
      </div>
    </div>
    
    <div ref="cytoscapeContainer" class="cytoscape-container"></div>
    
    <!-- 站点详情弹窗 -->
    <div v-if="selectedStation" class="station-detail-popup" :style="popupStyle">
      <div class="popup-content">
        <h4>{{ selectedStation.name }}</h4>
        <div class="station-info">
          <p><strong>站点类型：</strong>{{ selectedStation.stationType }}</p>
          <p><strong>距离下一站：</strong>{{ selectedStation.distanceToNext }} km</p>
          <p><strong>是否换乘站：</strong>{{ selectedStation.isTransfer ? '是' : '否' }}</p>
          <p><strong>最大客流量：</strong>{{ selectedStation.maxCapacity.toLocaleString() }}</p>
          <p><strong>站点ID：</strong>{{ selectedStation.stationId }}</p>
          <p><strong>知识点：</strong>{{ selectedStation.knowledge }}</p>
          <p><strong>详细内容：</strong>{{ selectedStation.knowledgeDetail }}</p>
        </div>
        <button @click="closePopup" class="close-btn">关闭</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import cytoscape from 'cytoscape'
import { changchunLine5Stations, getStationConnections } from '@/data/subwayStations'

const props = defineProps({
  // 当前阶段，不同阶段显示不同的站点状态
  stage: {
    type: Number,
    default: 1
  },
  // 已点亮的站点列表
  litStations: {
    type: Array,
    default: () => []
  },
  // 是否显示动画
  showAnimation: {
    type: Boolean,
    default: false
  },
  // 当前用户所属组
  currentGroup: {
    type: Number,
    default: 1
  }
})

const emit = defineEmits(['station-click'])

const cytoscapeContainer = ref(null)
const selectedStation = ref(null)
const popupStyle = ref({})
let cy = null

// 计算站点状态
const getStationStatus = (station) => {
  return props.litStations.includes(station.id) ? 'lit' : 'unlit'
}

// 创建Cytoscape图形
const createCytoscapeGraph = () => {
  if (!cytoscapeContainer.value) return

  // 准备节点数据
  const nodes = changchunLine5Stations.map(station => ({
    data: {
      id: station.id,
      name: station.name,
      nameEn: station.nameEn,
      status: getStationStatus(station),
      isTransfer: station.isTransfer,
      knowledge: station.knowledge,
      group: station.group,
      ...station
    },
    position: { x: station.position.x, y: station.position.y }
  }))

  // 准备边数据
  const connections = getStationConnections()
  const edges = connections.map((conn, index) => ({
    data: {
      id: `edge_${index}`,
      source: conn.source,
      target: conn.target,
      distance: conn.distance
    }
  }))

  // 创建Cytoscape实例
  cy = cytoscape({
    container: cytoscapeContainer.value,
    
    elements: {
      nodes: nodes,
      edges: edges
    },

    style: [
      // 节点样式
      {
        selector: 'node',
        style: {
          'width': 40,
          'height': 40,
          'background-color': (ele) => {
            const status = ele.data('status')
            const isTransfer = ele.data('isTransfer')
            if (status === 'lit') {
              return isTransfer ? '#ff6b6b' : '#4ecdc4'
            } else {
              return isTransfer ? '#ffcccb' : '#e8e8e8'
            }
          },
          'border-width': 3,
          'border-color': (ele) => {
            const status = ele.data('status')
            return status === 'lit' ? '#2c3e50' : '#bdc3c7'
          },
          'label': 'data(name)',
          'text-valign': 'bottom',
          'text-halign': 'center',
          'font-size': '12px',
          'font-weight': 'bold',
          'color': '#2c3e50',
          'text-margin-y': 10,
          'shape': (ele) => {
            return ele.data('isTransfer') ? 'diamond' : 'ellipse'
          }
        }
      },
      
      // 边样式
      {
        selector: 'edge',
        style: {
          'width': 4,
          'line-color': '#34495e',
          'target-arrow-color': '#34495e',
          'target-arrow-shape': 'triangle',
          'curve-style': 'bezier',
          'label': (ele) => `${ele.data('distance')}km`,
          'font-size': '10px',
          'text-rotation': 'autorotate',
          'text-margin-y': -10
        }
      },

      // 高亮节点样式
      {
        selector: 'node:selected',
        style: {
          'border-width': 5,
          'border-color': '#3498db',
          'background-color': '#3498db'
        }
      },

      // 悬停效果
      {
        selector: 'node:hover',
        style: {
          'border-width': 4,
          'border-color': '#e74c3c'
        }
      }
    ],

    layout: {
      name: 'preset',
      fit: true,
      padding: 30
    },

    // 禁用默认的拖拽和缩放
    userZoomingEnabled: true,
    userPanningEnabled: true,
    boxSelectionEnabled: false
  })

  // 添加点击事件
  cy.on('tap', 'node', (event) => {
    const node = event.target
    const stationData = node.data()
    
    // 找到完整的站点信息
    const fullStationInfo = changchunLine5Stations.find(s => s.id === stationData.id)
    if (fullStationInfo) {
      selectedStation.value = fullStationInfo
      
      // 计算弹窗位置
      const renderedPosition = node.renderedPosition()
      const containerRect = cytoscapeContainer.value.getBoundingClientRect()
      
      popupStyle.value = {
        left: `${renderedPosition.x + containerRect.left}px`,
        top: `${renderedPosition.y + containerRect.top - 50}px`
      }
      
      // 触发站点点击事件
      emit('station-click', fullStationInfo)
    }
  })

  // 添加背景点击事件关闭弹窗
  cy.on('tap', (event) => {
    if (event.target === cy) {
      closePopup()
    }
  })
}

// 更新站点状态
const updateStationStatus = () => {
  if (!cy) return
  
  changchunLine5Stations.forEach(station => {
    const node = cy.getElementById(station.id)
    if (node) {
      const newStatus = getStationStatus(station)
      node.data('status', newStatus)
    }
  })
  
  // 触发样式重新渲染
  cy.style().update()
}

// 播放点亮动画
const playLightUpAnimation = async () => {
  if (!cy || !props.showAnimation) return
  
  // 逐个点亮站点
  for (let i = 0; i < props.litStations.length; i++) {
    const stationId = props.litStations[i]
    const node = cy.getElementById(stationId)
    
    if (node) {
      // 添加动画效果
      node.animate({
        style: {
          'width': 60,
          'height': 60,
          'border-width': 6
        }
      }, {
        duration: 300
      }).then(() => {
        node.animate({
          style: {
            'width': 40,
            'height': 40,
            'border-width': 3
          }
        }, {
          duration: 200
        })
      })
    }
    
    // 等待一段时间再点亮下一个
    await new Promise(resolve => setTimeout(resolve, 500))
  }
}

// 关闭弹窗
const closePopup = () => {
  selectedStation.value = null
}

// 监听已点亮站点的变化
watch(() => props.litStations, () => {
  updateStationStatus()
  if (props.showAnimation) {
    playLightUpAnimation()
  }
}, { deep: true })

// 监听阶段变化
watch(() => props.stage, () => {
  updateStationStatus()
})

onMounted(() => {
  createCytoscapeGraph()
})

onUnmounted(() => {
  if (cy) {
    cy.destroy()
  }
})
</script>

<style scoped>
.subway-map-container {
  position: relative;
  width: 100%;
  height: 400px;
  border: 2px solid #ddd;
  border-radius: 8px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  overflow: hidden;
}

.map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  background: rgba(255, 255, 255, 0.9);
  border-bottom: 1px solid #ddd;
}

.map-title {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
}

.map-legend {
  display: flex;
  gap: 15px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #7f8c8d;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid #2c3e50;
}

.legend-dot.unlit {
  background-color: #e8e8e8;
  border-color: #bdc3c7;
}

.legend-dot.lit {
  background-color: #4ecdc4;
  border-color: #2c3e50;
}

.cytoscape-container {
  width: 100%;
  height: calc(100% - 60px);
  position: relative;
}

.station-detail-popup {
  position: fixed;
  z-index: 1000;
  background: white;
  border: 2px solid #3498db;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  min-width: 280px;
  max-width: 350px;
  transform: translate(-50%, -100%);
}

.popup-content {
  padding: 15px;
}

.popup-content h4 {
  margin: 0 0 10px 0;
  color: #2c3e50;
  font-size: 16px;
  border-bottom: 1px solid #ecf0f1;
  padding-bottom: 8px;
}

.station-info {
  margin-bottom: 15px;
}

.station-info p {
  margin: 5px 0;
  font-size: 14px;
  color: #34495e;
}

.station-info strong {
  color: #2c3e50;
}

.close-btn {
  background: #3498db;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.close-btn:hover {
  background: #2980b9;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .subway-map-container {
    height: 300px;
  }
  
  .map-header {
    flex-direction: column;
    gap: 10px;
    padding: 8px 10px;
  }
  
  .station-detail-popup {
    max-width: 250px;
    font-size: 12px;
  }
}
</style>

