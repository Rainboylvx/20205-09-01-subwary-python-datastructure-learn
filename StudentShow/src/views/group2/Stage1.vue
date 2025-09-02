<template>
  <div class="stage1-container">
    <!-- 标题区域 -->
    <div class="stage-header">
      <h1 class="stage-title">小组2 - 阶段一：超强街站数据类型选择</h1>
      <p class="stage-description">
        为5号线"超强街"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？
      </p>
    </div>

    <!-- 题目展示区域 -->
    <div class="question-section">
      <div class="question-card">
        <div class="question-header">
          <h3>{{ currentQuestion.title }}</h3>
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
          <p class="question-text">{{ currentQuestion.description }}</p>
          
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
                  :disabled="isCompleted"
                >
                  <el-option
                    v-for="option in dataTypeOptions"
                    :key="option.value"
                    :label="option.label"
                    :value="option.value"
                  >
                    <span>{{ option.label }}</span>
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
              :disabled="!isAnswerComplete"
              :loading="submitting"
            >
              提交答案
            </el-button>
          </div>

          <!-- 正确答案展示 -->
          <div v-if="isCompleted" class="correct-answer">
            <h4>正确答案和站点信息：</h4>
            <div class="station-info-display">
              <h4>{{ currentQuestion.stationName }} 站点信息：</h4>
              <div class="info-grid">
                <div class="info-item"><strong>站名：</strong>"超强街"</div>
                <div class="info-item"><strong>距离下一站（KM）：</strong>1.8</div>
                <div class="info-item"><strong>是否换乘站：</strong>False</div>
                <div class="info-item"><strong>最大客流量：</strong>8,000</div>
                <div class="info-item"><strong>ID编号：</strong>2016002</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { dataTypeOptions } from '@/data/subwayStations'
import { questionApi } from '../../api'
const submitting = ref(false)
const isCompleted = ref(false)

const answers = reactive({
  name: '', distance: '', isTransfer: '', capacity: '', id: ''
})

const currentQuestion = {
  title: '小组2：超强街站数据类型选择',
  description: '为5号线"超强街"建立数字站点，在计算机内存储时，可以怎样描述该站点的特征？',
  stationName: '超强街',
  features: [
    { key: 'name', label: '站点名', correctAnswer: 'string' },
    { key: 'distance', label: '距离下一站的距离（KM）', correctAnswer: 'float' },
    { key: 'isTransfer', label: '是否为换乘站', correctAnswer: 'bool' },
    { key: 'capacity', label: '最大客流数', correctAnswer: 'int' },
    { key: 'id', label: '站点ID编号', correctAnswer: 'int' }
  ]
}

const isAnswerComplete = computed(() => {
  return Object.values(answers).every(answer => answer !== '')
})

const submitAnswer = async () => {
  if (!isAnswerComplete.value) {
    ElMessage.warning('请完成所有选择后再提交')
    return
  }

  submitting.value = true
  
  try {
    // 准备正确答案对象
    const correctAnswers = {}
    currentQuestion.features.forEach(feature => {
      correctAnswers[feature.key] = feature.correctAnswer
    })

    // 使用API模块提交到后台
    const response = await  questionApi.submitAnswer({
      stationName: currentQuestion.stationName,
      stationId: 'station_002', // 超强街站ID
      answers: { ...answers },
      correctAnswers: correctAnswers,
      questionId: currentQuestion.id
    })

    if (response.success) {
      isCompleted.value = true
      const { score } = response.data
      ElMessage.success(`提交成功！得分：${score}分，${currentQuestion.stationName}站已点亮！`)
    } else {
      throw new Error(response.message || '提交失败')
    }
    
  } catch (error) {
    console.error('Submit error:', error)
    if (error.response) {
      const errorMessage = error.response.data?.message || '服务器错误'
      ElMessage.error(`提交失败：${errorMessage}`)
    } else {
      ElMessage.error('提交失败，请重试')
    }
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.stage1-container { padding: 20px; max-width: 1200px; margin: 0 auto; }

.stage-header { text-align: center; margin-bottom: 30px; }
.stage-title { font-size: 28px; color: #2c3e50; margin-bottom: 10px; }
.stage-description { font-size: 16px; color: #7f8c8d; line-height: 1.6; max-width: 800px; margin: 0 auto; }
.question-section { margin-bottom: 30px; }
.question-card { border: 2px solid #e1e8ed; border-radius: 12px; padding: 20px; background: white; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05); }
.question-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #eee; }
.question-header h3 { margin: 0; color: #2c3e50; font-size: 18px; }
.question-text { color: #5a6c7d; line-height: 1.6; margin-bottom: 20px; }
.data-type-selection h4 { color: #2c3e50; margin-bottom: 15px; font-size: 16px; }
.station-features { display: flex; flex-direction: column; gap: 15px; }
.feature-item { display: flex; align-items: center; gap: 10px; }
.feature-label { min-width: 150px; font-weight: 500; color: #2c3e50; }
.feature-item .el-select { flex: 1; }
.submit-section { margin-top: 20px; text-align: center; }
.correct-answer { margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px; border-left: 4px solid #67c23a; }
.correct-answer h4 { color: #2c3e50; margin-bottom: 10px; }
.station-info-display { padding: 15px; background: white; border-radius: 8px; border: 1px solid #e1e8ed; }
.station-info-display h4 { color: #2c3e50; margin-bottom: 10px; }
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; }
.info-item { font-size: 14px; color: #5a6c7d; }
.info-item strong { color: #2c3e50; }
</style>
