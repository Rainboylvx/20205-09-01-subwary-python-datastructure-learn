<template>
  <div class="stage1-container">
    <!-- 标题区域 -->
    <div class="stage-header">
      <h1 class="stage-title">阶段一：站点建立（为站点选择合适的数据类型）</h1>
      <p class="stage-description">
        为长春地铁5号线的各个站点建立数字化模型，在计算机内存储时，需要选择合适的数据类型来描述站点的特征。
      </p>
    </div>

    <!-- 题目展示区域 -->
    <div class="questions-section">
      <div class="group-questions">
        <div 
          v-for="group in groupQuestions" 
          :key="group.id"
          class="question-card"
          :class="{ 'completed': group.completed, 'current': currentGroup === group.id }"
        >
          <div class="question-header">
            <h3>{{ group.title }}</h3>
            <div class="question-status">
              <el-tag 
                :type="group.completed ? 'success' : (currentGroup === group.id ? 'primary' : 'info')"
                size="small"
              >
                {{ group.completed ? '已完成' : (currentGroup === group.id ? '当前组' : '待完成') }}
              </el-tag>
            </div>
          </div>
          
          <div class="question-content">
            <p class="question-text">{{ group.question }}</p>
            
            <!-- 数据类型选择 -->
            <div class="data-type-selection">
              <h4>请为以下站点特征选择合适的数据类型：</h4>
              <div class="station-features">
                <div 
                  v-for="feature in stationFeatures" 
                  :key="feature.key"
                  class="feature-item"
                >
                  <span class="feature-label">{{ feature.label }}：</span>
                  <el-select 
                    v-model="group.answers[feature.key]"
                    placeholder="请选择数据类型"
                    @change="handleAnswerChange(group.id, feature.key, $event)"
                    :disabled="group.completed || currentGroup !== group.id"
                  >
                    <el-option
                      v-for="option in dataTypeOptions"
                      :key="option.value"
                      :label="option.label"
                      :value="option.value"
                    >
                      <span>{{ option.label }}</span>
                      <span class="option-description">{{ option.description }}</span>
                    </el-option>
                  </el-select>
                </div>
              </div>
            </div>

            <!-- 提交按钮 -->
            <div class="submit-section" v-if="currentGroup === group.id">
              <el-button 
                type="primary" 
                @click="submitAnswer(group.id)"
                :disabled="!isAnswerComplete(group.id) || group.completed"
                :loading="submitting"
              >
                提交答案
              </el-button>
            </div>

            <!-- 正确答案展示 -->
            <div v-if="group.completed" class="correct-answer">
              <h4>正确答案：</h4>
              <div class="answer-display">
                <div v-for="feature in stationFeatures" :key="feature.key" class="answer-item">
                  <span class="feature-name">{{ feature.label }}：</span>
                  <el-tag 
                    :type="group.answers[feature.key] === correctAnswers[feature.key] ? 'success' : 'danger'"
                    size="small"
                  >
                    {{ getDataTypeLabel(correctAnswers[feature.key]) }}
                  </el-tag>
                  <span v-if="group.answers[feature.key] !== correctAnswers[feature.key]" class="user-answer">
                    （您的答案：{{ getDataTypeLabel(group.answers[feature.key]) }}）
                  </span>
                </div>
              </div>
              
              <!-- 站点信息展示 -->
              <div class="station-info-display">
                <h4>{{ group.stationName }} 站点信息：</h4>
                <div class="info-grid">
                  <div class="info-item">
                    <strong>站名：</strong>"{{ group.stationName }}"
                  </div>
                  <div class="info-item">
                    <strong>距离下一站（KM）：</strong>{{ group.stationInfo.distanceToNext }}
                  </div>
                  <div class="info-item">
                    <strong>是否换乘站：</strong>{{ group.stationInfo.isTransfer ? 'True' : 'False' }}
                  </div>
                  <div class="info-item">
                    <strong>最大客流量：</strong>{{ group.stationInfo.maxCapacity.toLocaleString() }}
                  </div>
                  <div class="info-item">
                    <strong>ID编号：</strong>{{ group.stationInfo.stationId }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 进度指示器 -->
    <div class="progress-section">
      <h3>完成进度</h3>
      <el-progress 
        :percentage="completionPercentage" 
        :color="progressColor"
        :stroke-width="8"
      />
      <p class="progress-text">{{ completedGroups }}/{{ totalGroups }} 个小组已完成</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { changchunLine5Stations, dataTypeOptions, stationsByGroup } from '@/data/subwayStations'
import { useUserStore } from '@/store/useUserStore'

console.log('Stage1.vue: 组件初始化')

const userStore = useUserStore()
const currentGroup = computed(() => userStore.userGroup)

// 响应式数据
const submitting = ref(false)

// 站点特征定义
const stationFeatures = [
  { key: 'name', label: '站点名' },
  { key: 'distance', label: '距离下一站的距离（KM）' },
  { key: 'isTransfer', label: '是否为换乘站' },
  { key: 'capacity', label: '最大客流数' },
  { key: 'id', label: '站点ID编号' }
]

// 正确答案
const correctAnswers = {
  name: 'string',      // 站点名 - 字符串
  distance: 'float',   // 距离 - 浮点数
  isTransfer: 'bool',  // 是否换乘站 - 布尔值
  capacity: 'int',     // 客流量 - 整数
  id: 'int'           // ID - 整数
}

// 小组题目数据
const groupQuestions = reactive([
  {
    id: 1,
    title: '小组1：西南枢纽站',
    stationName: '西南枢纽',
    question: '为5号线"西南枢纽"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
    answers: {
      name: '',
      distance: '',
      isTransfer: '',
      capacity: '',
      id: ''
    },
    completed: false,
    stationInfo: changchunLine5Stations.find(s => s.name === '西南枢纽')
  },
  {
    id: 2,
    title: '小组2：超强街站',
    stationName: '超强街',
    question: '为5号线"超强街"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
    answers: {
      name: '',
      distance: '',
      isTransfer: '',
      capacity: '',
      id: ''
    },
    completed: false,
    stationInfo: changchunLine5Stations.find(s => s.name === '超强街')
  },
  {
    id: 3,
    title: '小组3：硅谷广场站',
    stationName: '硅谷广场',
    question: '为5号线"硅谷广场"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
    answers: {
      name: '',
      distance: '',
      isTransfer: '',
      capacity: '',
      id: ''
    },
    completed: false,
    stationInfo: changchunLine5Stations.find(s => s.name === '硅谷广场')
  },
  {
    id: 4,
    title: '小组4：人民广场站',
    stationName: '人民广场',
    question: '为5号线"人民广场"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
    answers: {
      name: '',
      distance: '',
      isTransfer: '',
      capacity: '',
      id: ''
    },
    completed: false,
    stationInfo: changchunLine5Stations.find(s => s.name === '人民广场')
  }
])

// 计算属性
const completedGroups = computed(() => {
  return groupQuestions.filter(group => group.completed).length
})

const totalGroups = computed(() => groupQuestions.length)

const completionPercentage = computed(() => {
  return Math.round((completedGroups.value / totalGroups.value) * 100)
})

const progressColor = computed(() => {
  const percentage = completionPercentage.value
  if (percentage === 100) return '#67c23a'
  if (percentage >= 50) return '#e6a23c'
  return '#f56c6c'
})

// 方法
const handleAnswerChange = (groupId, featureKey, value) => {
  const group = groupQuestions.find(g => g.id === groupId)
  if (group) {
    group.answers[featureKey] = value
  }
}

const isAnswerComplete = (groupId) => {
  const group = groupQuestions.find(g => g.id === groupId)
  if (!group) return false
  
  return Object.values(group.answers).every(answer => answer !== '')
}

const getDataTypeLabel = (value) => {
  const option = dataTypeOptions.find(opt => opt.value === value)
  return option ? option.label : value
}

const submitAnswer = async (groupId) => {
  const group = groupQuestions.find(g => g.id === groupId)
  if (!group || !isAnswerComplete(groupId)) {
    ElMessage.warning('请完成所有选择后再提交')
    return
  }

  submitting.value = true
  
  try {
    // 模拟提交延迟
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 标记为已完成
    group.completed = true
    
    // 计算得分
    let correctCount = 0
    Object.keys(correctAnswers).forEach(key => {
      if (group.answers[key] === correctAnswers[key]) {
        correctCount++
      }
    })
    
    const score = (correctCount / Object.keys(correctAnswers).length) * 100
    
    ElMessage.success(`提交成功！得分：${Math.round(score)}分，${group.stationName}站题目已完成！`)
    
  } catch (error) {
    ElMessage.error('提交失败，请重试')
    console.error('Submit error:', error)
  } finally {
    submitting.value = false
  }
}



onMounted(() => {
  console.log('Stage1.vue: 组件已挂载')
  console.log('当前用户组:', currentGroup.value)
})
</script>

<style scoped>
.stage1-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}



.stage-header {
  text-align: center;
  margin-bottom: 30px;
}

.stage-title {
  font-size: 28px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.stage-description {
  font-size: 16px;
  color: #7f8c8d;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
}

.questions-section {
  margin-bottom: 30px;
}

.group-questions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 20px;
}

.question-card {
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 20px;
  background: white;
  transition: all 0.3s ease;
}

.question-card.current {
  border-color: #409eff;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.15);
}

.question-card.completed {
  border-color: #67c23a;
  background: #f0f9ff;
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.question-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 18px;
}

.question-text {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 20px;
}

.data-type-selection h4 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 16px;
}

.station-features {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.feature-label {
  min-width: 150px;
  font-weight: 500;
  color: #2c3e50;
}

.feature-item .el-select {
  flex: 1;
}

.option-description {
  font-size: 12px;
  color: #8492a6;
  margin-left: 10px;
}

.submit-section {
  margin-top: 20px;
  text-align: center;
}

.correct-answer {
  margin-top: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #67c23a;
}

.correct-answer h4 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.answer-display {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 15px;
}

.answer-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.feature-name {
  min-width: 120px;
  font-weight: 500;
}

.user-answer {
  font-size: 12px;
  color: #f56c6c;
}

.station-info-display {
  margin-top: 15px;
  padding: 15px;
  background: white;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
}

.station-info-display h4 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
}

.info-item {
  font-size: 14px;
  color: #5a6c7d;
}

.info-item strong {
  color: #2c3e50;
}

.progress-section {
  text-align: center;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  margin-top: 30px;
}

.progress-section h3 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.progress-text {
  margin-top: 10px;
  color: #7f8c8d;
  font-size: 14px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .group-questions {
    grid-template-columns: 1fr;
  }
  
  .feature-item {
    flex-direction: column;
    align-items: stretch;
  }
  
  .feature-label {
    min-width: auto;
  }
  
  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>