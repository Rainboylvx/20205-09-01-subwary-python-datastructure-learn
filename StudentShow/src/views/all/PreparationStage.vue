<template>
  <div class="preparation-container">
    <!-- 标题区域 -->
    <div class="stage-header">
      <h1 class="stage-title">准备阶段：建立地铁站点地图</h1>
      <p class="stage-description">
        建立和真实长春地铁地图类似的5号线的站点地图，了解站点的相对位置和基本信息。
        全班分为4个小组，每个小组有不同的任务。
      </p>
    </div>

    <!-- 地铁线路图展示区域 -->
    <div class="subway-map-section">
      <div class="map-container">
        <h3>长春地铁5号线站点分布图</h3>
        <subway-map 
          :stage="0"
          :lit-stations="[]"
          :show-animation="false"
          :current-group="currentGroup"
          @station-click="handleStationClick"
        />
      </div>
    </div>

    <!-- 站点信息展示 -->
    <div class="stations-info-section">
      <h3>站点基本信息</h3>
      <div class="stations-grid">
        <div 
          v-for="station in allStations" 
          :key="station.id"
          class="station-card"
          :class="{ 'highlighted': highlightedStation === station.id }"
        >
          <div class="station-header">
            <h4 class="station-name">{{ station.name }}</h4>
            <div class="station-type-badge" :class="getStationTypeClass(station.stationType)">
              {{ station.stationType }}
            </div>
          </div>
          
          <div class="station-details">
            <div class="detail-item">
              <span class="detail-label">英文名：</span>
              <span class="detail-value">{{ station.nameEn }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">站点类型：</span>
              <span class="detail-value">{{ station.stationType }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">是否换乘：</span>
              <span class="detail-value">{{ station.isTransfer ? '是' : '否' }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">距离下一站：</span>
              <span class="detail-value">{{ station.distanceToNext }} km</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">最大客流：</span>
              <span class="detail-value">{{ station.maxCapacity.toLocaleString() }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">站点ID：</span>
              <span class="detail-value">{{ station.stationId }}</span>
            </div>
            <div class="detail-item knowledge-item">
              <span class="detail-label">知识点：</span>
              <span class="detail-value knowledge-badge">{{ station.knowledge }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">详细内容：</span>
              <span class="detail-value knowledge-detail">{{ station.knowledgeDetail }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 分组任务说明 -->
    <div class="group-tasks-section">
      <h3>小组任务分配</h3>
      <div class="groups-grid">
        <div 
          v-for="group in groupTasks" 
          :key="group.id"
          class="group-card"
          :class="{ 'current-group': currentGroup === group.id }"
        >
          <div class="group-header">
            <div class="group-number">小组{{ group.id }}</div>
            <div class="group-status">
              <el-tag 
                :type="currentGroup === group.id ? 'primary' : 'info'"
                size="small"
              >
                {{ currentGroup === group.id ? '您的小组' : '其他小组' }}
              </el-tag>
            </div>
          </div>
          
          <div class="group-content">
            <h4>负责站点：{{ group.stationName }}</h4>
            <p class="group-description">{{ group.description }}</p>
            
            <div class="group-stations">
              <h5>主要研究站点：</h5>
              <div class="stations-list">
                <div 
                  v-for="stationId in group.stationIds" 
                  :key="stationId"
                  class="mini-station"
                  @click="highlightStation(stationId)"
                >
                  {{ getStationName(stationId) }}
                </div>
              </div>
            </div>
            
            <div class="knowledge-focus">
              <h5>重点学习：</h5>
              <div class="knowledge-tags">
                <el-tag 
                  v-for="knowledge in group.knowledgePoints" 
                  :key="knowledge"
                  size="small"
                  type="success"
                >
                  {{ knowledge }}
                </el-tag>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 学习目标 -->
    <div class="learning-objectives">
      <h3>学习目标</h3>
      <div class="objectives-content">
        <div class="objective-card">
          <div class="objective-icon">🎯</div>
          <h4>理解数据结构基本概念</h4>
          <p>通过地铁站点的实例，理解数组、链表、树、图等数据结构的特点和应用场景。</p>
        </div>
        
        <div class="objective-card">
          <div class="objective-icon">🔗</div>
          <h4>掌握数据类型选择</h4>
          <p>学会为不同的数据特征选择合适的数据类型，如整型、浮点型、字符串型、布尔型等。</p>
        </div>
        
        <div class="objective-card">
          <div class="objective-icon">🗂️</div>
          <h4>学习数据管理方式</h4>
          <p>了解如何组织和管理复杂数据，包括列表、字典、元组等数据结构的使用。</p>
        </div>
        
        <div class="objective-card">
          <div class="objective-icon">🌐</div>
          <h4>分析逻辑关系</h4>
          <p>通过地铁网络分析，理解线性结构、树形结构、图形结构等不同逻辑关系的特点。</p>
        </div>
      </div>
    </div>

    <!-- 开始学习按钮 -->
    <div class="start-learning-section">
      <el-button 
        type="primary" 
        size="large"
        @click="startLearning"
        class="start-btn"
      >
        开始阶段一：站点建立
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import SubwayMap from '@/components/SubwayMap.vue'
import { changchunLine5Stations, stationsByGroup } from '@/data/subwayStations'
import { useUserStore } from '@/store/useUserStore'

console.log('PreparationStage.vue: 组件初始化')

const router = useRouter()
const userStore = useUserStore()
const currentGroup = computed(() => userStore.userGroup)

// 响应式数据
const highlightedStation = ref(null)

// 所有站点数据
const allStations = changchunLine5Stations

// 小组任务数据
const groupTasks = [
  {
    id: 1,
    stationName: '西南枢纽、东大桥',
    description: '负责研究起点站和终点站的特殊性，以及数组数据结构的应用',
    stationIds: ['station_001', 'station_009'],
    knowledgePoints: ['数组', '图']
  },
  {
    id: 2,
    stationName: '超强街、工农大路',
    description: '负责研究普通站点的数据存储，以及数组和树结构的特点',
    stationIds: ['station_002', 'station_006'],
    knowledgePoints: ['数组', '树']
  },
  {
    id: 3,
    stationName: '硅谷广场、人民广场',
    description: '负责研究重要站点和换乘站的复杂性，以及链表和树结构',
    stationIds: ['station_005', 'station_007'],
    knowledgePoints: ['链表', '树']
  },
  {
    id: 4,
    stationName: '安新路、大经路',
    description: '负责研究站点间的连接关系，以及链表和图结构的应用',
    stationIds: ['station_004', 'station_008'],
    knowledgePoints: ['链表', '图']
  }
]

// 方法
const getStationTypeClass = (stationType) => {
  switch (stationType) {
    case '换乘站':
      return 'transfer-station'
    case '重要站':
      return 'important-station'
    case '终点站':
      return 'terminal-station'
    default:
      return 'normal-station'
  }
}

const getStationName = (stationId) => {
  const station = allStations.find(s => s.id === stationId)
  return station ? station.name : ''
}

const highlightStation = (stationId) => {
  highlightedStation.value = stationId
  
  // 3秒后取消高亮
  setTimeout(() => {
    highlightedStation.value = null
  }, 3000)
}

const handleStationClick = (station) => {
  console.log('点击了站点:', station)
  highlightStation(station.id)
  
  ElMessage.info(`您点击了 ${station.name} 站`)
}

const startLearning = () => {
  ElMessage.success('准备进入阶段一：站点建立')
  router.push('/all/stage1')
}

onMounted(() => {
  console.log('PreparationStage.vue: 组件已挂载')
  console.log('当前用户组:', currentGroup.value)
})
</script>

<style scoped>
.preparation-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.stage-header {
  text-align: center;
  margin-bottom: 40px;
}

.stage-title {
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 15px;
  font-weight: 600;
}

.stage-description {
  font-size: 18px;
  color: #7f8c8d;
  line-height: 1.6;
  max-width: 900px;
  margin: 0 auto;
}

.subway-map-section {
  margin-bottom: 40px;
}

.map-container {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.map-container h3 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 20px;
}

.stations-info-section {
  margin-bottom: 40px;
}

.stations-info-section h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  text-align: center;
  font-size: 24px;
}

.stations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}

.station-card {
  background: white;
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.station-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.station-card.highlighted {
  border-color: #409eff;
  background: #f0f7ff;
  transform: translateY(-4px);
  box-shadow: 0 12px 25px rgba(64, 158, 255, 0.2);
}

.station-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #f0f0f0;
}

.station-name {
  margin: 0;
  color: #2c3e50;
  font-size: 18px;
  font-weight: 600;
}

.station-type-badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  color: white;
}

.transfer-station {
  background: #e74c3c;
}

.important-station {
  background: #f39c12;
}

.terminal-station {
  background: #8e44ad;
}

.normal-station {
  background: #95a5a6;
}

.station-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.detail-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.detail-label {
  min-width: 80px;
  font-weight: 500;
  color: #5a6c7d;
  font-size: 14px;
}

.detail-value {
  color: #2c3e50;
  font-size: 14px;
  flex: 1;
}

.knowledge-item {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid #f0f0f0;
}

.knowledge-badge {
  background: #67c23a;
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.knowledge-detail {
  font-style: italic;
  color: #7f8c8d;
}

.group-tasks-section {
  margin-bottom: 40px;
}

.group-tasks-section h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  text-align: center;
  font-size: 24px;
}

.groups-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.group-card {
  background: white;
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s ease;
}

.group-card.current-group {
  border-color: #409eff;
  background: #f0f7ff;
  box-shadow: 0 4px 15px rgba(64, 158, 255, 0.15);
}

.group-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.group-number {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
}

.group-content h4 {
  color: #2c3e50;
  margin-bottom: 8px;
  font-size: 16px;
}

.group-description {
  color: #7f8c8d;
  line-height: 1.5;
  margin-bottom: 15px;
  font-size: 14px;
}

.group-stations h5,
.knowledge-focus h5 {
  color: #2c3e50;
  margin-bottom: 8px;
  font-size: 14px;
}

.stations-list {
  display: flex;
  gap: 8px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.mini-station {
  padding: 4px 8px;
  background: #409eff;
  color: white;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mini-station:hover {
  background: #337ecc;
  transform: translateY(-1px);
}

.knowledge-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.learning-objectives {
  margin-bottom: 40px;
}

.learning-objectives h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  text-align: center;
  font-size: 24px;
}

.objectives-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.objective-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}

.objective-card:hover {
  transform: translateY(-5px);
}

.objective-icon {
  font-size: 36px;
  margin-bottom: 15px;
}

.objective-card h4 {
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 16px;
}

.objective-card p {
  color: #7f8c8d;
  line-height: 1.5;
  font-size: 14px;
}

.start-learning-section {
  text-align: center;
  margin-top: 40px;
}

.start-btn {
  font-size: 18px;
  padding: 15px 40px;
  border-radius: 8px;
  font-weight: 600;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .stations-grid {
    grid-template-columns: 1fr;
  }
  
  .groups-grid {
    grid-template-columns: 1fr;
  }
  
  .objectives-content {
    grid-template-columns: 1fr;
  }
  
  .station-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .detail-item {
    flex-direction: column;
    gap: 4px;
  }
  
  .detail-label {
    min-width: auto;
  }
}
</style>

