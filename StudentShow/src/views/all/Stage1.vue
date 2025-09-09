<template>
  <div class="stage1-container">
    <!-- 标题区域 -->
    <div class="stage-header">
      <h1 class="stage-title">小组{{ userStore.userGroup }} - 阶段二：{{ trainStation }}站数据类型选择</h1>
      <p class="stage-description">
        为5号线{{ trainStation }}建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？
      </p>
    </div>

    <!-- 探究问题区域 -->
    <div class="exploration-section">
      <div class="exploration-card">
        <h3 class="exploration-title">探究问题二：</h3>
        <div class="exploration-content">
          <p class="exploration-question">
            "以'硅谷大街站'为例，我们需要告诉计算机关于这个站点的哪些信息？（忽略外观、颜色等）哪些是计算机导航时必需的核心信息？"用何种数据类型来表示这些属性呢？"
          </p>
          <p class="exploration-description">
            地铁站点的特征在计算机内如何表述，用什么方式表述？
          </p>
          
          <!-- 微课视频 -->
          <div class="micro-course-section">
            <h4>微课</h4>
            <div class="video-container">
              <video 
                controls 
                width="100%" 
                height="400"
                preload="metadata"
                class="micro-course-video"
              >
                <source src="/stage1.mp4" type="video/mp4">
                您的浏览器不支持视频播放。
              </video>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 题目展示区域 -->
    <div class="question-section">
      <div class="question-card">
        <div class="question-header">
          <h3>小组{{ userStore.userGroup }} - 阶段二：{{ trainStation }}站数据类型选择</h3>
          <div class="question-status">
            <el-tag 
              :type="isCompleted ? 'success' : 'primary'"
              size="small"
            >
              {{ isCompleted ? '已完成' : '当前题目' }}
            </el-tag>
          </div>
        </div>
        
        <div class="question-content">
          <p class="question-text"> 为5号线 {{ trainStation}}建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？ </p>
          
          <!-- 数据类型选择 -->
          <div class="data-type-selection">
            <h4>请为以下站点特征选择合适的数据类型：</h4>
            <div class="station-features">
              <div 
                v-for="feature in currentQuestion.features" 
                :key="feature.key"
                class="feature-item"
              >
                <span class="feature-label">{{ feature.label }}：</span>
                <el-select 
                  v-model="answers[feature.key]"
                  placeholder="请选择数据类型"
                  @change="handleAnswerChange(feature.key, $event)"
                  :disabled="isCompleted"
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
          <div class="submit-section" v-if="!isCompleted">
            <el-button 
              type="primary" 
              @click="submitAnswer"
              :disabled="!isAnswerComplete || isCompleted"
              :loading="submitting"
            >
              提交答案
            </el-button>
          </div>

          <!-- 分数显示区域 -->
          <ScoreDisplay 
            v-if="isCompleted" 
            :currentScore="totalScore" 
            :totalScore="50" 
          />

          <!-- 正确答案展示 -->
          <div v-if="isCompleted" class="correct-answer">
            <h4>正确答案：</h4>
            <div class="answer-display">
              <div v-for="feature in currentQuestion.features" :key="feature.key" class="answer-item">
                <span class="feature-name">{{ feature.label }}：</span>
                <el-tag 
                  :type="answers[feature.key] === feature.correctAnswer ? 'success' : 'danger'"
                  size="small"
                >
                  {{ getDataTypeLabel(feature.correctAnswer) }}
                </el-tag>
                <span v-if="answers[feature.key] !== feature.correctAnswer" class="user-answer">
                  （您的答案：{{ getDataTypeLabel(answers[feature.key]) }}）
                </span>
                <div class="explanation">{{ feature.explanation }}</div>
              </div>
            </div>
            
            <!-- 站点信息展示 -->
            <div class="station-info-display">
              <h4>{{ currentQuestion.stationName }} 站点信息：</h4>
              <div class="info-grid">
                <div class="info-item">
                  <strong>站名：</strong>"{{ currentQuestion.stationName }}"
                </div>
                <div class="info-item">
                  <strong>距离下一站（KM）：</strong>2.3
                </div>
                <div class="info-item">
                  <strong>是否换乘站：</strong>True
                </div>
                <div class="info-item">
                  <strong>最大客流量：</strong>10,000
                </div>
                <div class="info-item">
                  <strong>ID编号：</strong>2016001
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { dataTypeOptions } from '@/data/subwayStations'
import { questionApi } from '../../api'
import { answerCheck } from '../../api/answser_check'
import ScoreDisplay from '@/components/ScoreDisplay.vue'
import { useUserStore } from '@/store/useUserStore'
import { celebtrate } from '@/api/confetti'

console.log('Group1 Stage1.vue: 组件初始化')

const userStore = useUserStore()

// 响应式数据
const submitting = ref(false)
const isCompleted = ref(false)

const trainStation = computed(() => {
  if (userStore.userGroup === '1')
    return '“西南枢纽”'
  if (userStore.userGroup === '2')
    return '“超强街”'
  if (userStore.userGroup === '3')
    return '“硅谷广场”'
  if (userStore.userGroup === '4')
    return '“人民广场”'
  return "unkown"
})

// 答案数据
const answers = reactive({
  name: '',
  distance: '',
  isTransfer: '',
  capacity: '',
  id: ''
})

const totalScore = ref(0)

// 当前题目
const currentQuestion = {
  id: 'stage1_group1',
  title: '小组1：西南枢纽站数据类型选择',
  description: '为5号线"西南枢纽"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
  stationName: '西南枢纽',
  group: 'group1',
  stage: 1,
  needTeacherCheck: false,
  baseScore: 10,
  answer: '',
  isReviewed: true,
  features: [
    {
      key: 'name',
      label: '站点名',
      correctAnswer: 'string',
      explanation: '站点名是文本信息，应该使用字符串类型存储',
      baseScore: 10,
    },
    {
      key: 'distance',
      label: '距离下一站的距离（KM）',
      correctAnswer: 'float',
      baseScore: 10,
      explanation: '距离通常包含小数，应该使用浮点型存储'
    },
    {
      key: 'isTransfer',
      label: '是否为换乘站',
      correctAnswer: 'bool',
      baseScore: 10,
      explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
    },
    {
      key: 'capacity',
      label: '最大客流数',
      correctAnswer: 'int',
      baseScore: 10,
      explanation: '客流数是整数，应该使用整型存储'
    },
    {
      key: 'id',
      label: '站点ID编号',
      correctAnswer: 'int',
      baseScore: 10,
      explanation: 'ID编号通常是整数，应该使用整型存储'
    }
  ]
}

// 计算属性
const isAnswerComplete = computed(() => {
  return Object.values(answers).every(answer => answer !== '')
})

// 方法
const handleAnswerChange = (featureKey, value) => {
  answers[featureKey] = value
  console.log(answers)
}

const getDataTypeLabel = (value) => {
  const option = dataTypeOptions.find(opt => opt.value === value)
  return option ? option.label : value
}

const submitAnswer = async () => {
  if (!isAnswerComplete.value) {
    ElMessage.warning('请完成所有选择后再提交')
    return
  }

  submitting.value = true

  let submitVal = answerCheck(currentQuestion.group,currentQuestion.stage,JSON.stringify(answers))

  totalScore.value = 0;

  for( let currentFeature of currentQuestion.features) {
    if( answers[currentFeature.key] === currentFeature.correctAnswer) {
      totalScore.value += currentFeature.baseScore
    }
  }
  
  try {
    // 准备正确答案对象
    const correctAnswers = {}
    currentQuestion.features.forEach(feature => {
      correctAnswers[feature.key] = feature.correctAnswer
    })

    // 使用API模块提交到后台
    console.log('group1 stage1 post createQuestion begin ->')
    const response = await questionApi.createQuestion({
      ...currentQuestion,
      baseScore: totalScore.value, // 基础分, 自动评分时候,就是这个问题的分数
      isReviewed:true,
      group: "group" + userStore.userGroup,
      stage:1,
      description: `为5号线${trainStation }建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？`,
      answer: JSON.stringify(answers),
    })
    if(totalScore.value == 50) {
      celebtrate()
    }
    console.log(answers)
    console.log(response)
    if (response) {
      // 标记为已完成
      isCompleted.value = true
      
      ElMessage.success(`提交成功！等待老师审核！`)
      
      console.log('提交成功:', response)
    } else {
      throw new Error(response.message || '提交失败')
    }
    
  } catch (error) {
    console.error('Submit error:', error)
    
    if (error.response) {
      // 服务器返回了错误响应
      const errorMessage = error.response.data?.message || '服务器错误'
      ElMessage.error(`提交失败：${errorMessage}`)
    } else if (error.request) {
      // 请求发出但没有收到响应
      ElMessage.error('网络错误，请检查网络连接')
    } else {
      // 其他错误
      ElMessage.error('提交失败，请重试')
    }
  } finally {
    submitting.value = false
  }
}



onMounted(() => {
  console.log('Group1 Stage1.vue: 组件已挂载')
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

.exploration-section {
  margin-bottom: 30px;
}

.exploration-card {
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 20px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
}

.exploration-title {
  color: #2c3e50;
  font-size: 20px;
  margin-bottom: 15px;
  font-weight: 600;
}

.exploration-content {
  line-height: 1.6;
}

.exploration-question {
  color: #34495e;
  font-size: 16px;
  margin-bottom: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-left: 4px solid #3498db;
  border-radius: 6px;
}

.exploration-description {
  color: #5a6c7d;
  font-size: 15px;
  margin-bottom: 20px;
  font-style: italic;
}

.micro-course-section {
  margin-top: 20px;
}

.micro-course-section h4 {
  color: #2c3e50;
  font-size: 18px;
  margin-bottom: 15px;
  font-weight: 600;
}

.video-container {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.micro-course-video {
  border-radius: 6px;
  max-width: 100%;
  height: auto;
}

.question-section {
  margin-bottom: 30px;
}

.question-card {
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 20px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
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
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  background: white;
  border-radius: 6px;
}

.feature-name {
  font-weight: 500;
}

.user-answer {
  font-size: 12px;
  color: #f56c6c;
}

.explanation {
  font-size: 12px;
  color: #67c23a;
  font-style: italic;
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

/* 响应式调整 */
@media (max-width: 768px) {
  .stage-title {
    font-size: 22px;
  }
  
  .exploration-title {
    font-size: 18px;
  }
  
  .exploration-question {
    font-size: 14px;
    padding: 12px;
  }
  
  .exploration-description {
    font-size: 14px;
  }
  
  .micro-course-section h4 {
    font-size: 16px;
  }
  
  .video-container {
    padding: 8px;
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
