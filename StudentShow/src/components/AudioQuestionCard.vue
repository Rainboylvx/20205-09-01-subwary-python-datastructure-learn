<template>
  <div class="question-card" :class="{ 'correct': isCorrect, 'incorrect': isIncorrect }">
    <div class="question-header">
      <div class="question-title">{{ question.title }}</div>
      <el-tag v-if="status" :type="tagType">{{ statusText }}</el-tag>
    </div>
    
    <div class="question-content">
      <p class="question-desc">{{ question.desc }}</p>
      
      <!-- 音频播放组件 (如果有音频) -->
      <div v-if="question.audioUrl" class="audio-section">
        <audio controls :src="question.audioUrl"></audio>
      </div>
      
      <!-- 答案输入区域 -->
      <div class="answer-section">
        <el-form :model="answerForm" @submit.prevent="submitAnswer">
          <!-- 选择题 -->
          <div v-if="question.type === 'choice'">
            <el-radio-group v-model="answerForm.choice">
              <div v-for="(option, index) in question.options" :key="index">
                <el-radio :label="option.value">{{ option.label }}</el-radio>
              </div>
            </el-radio-group>
          </div>
          
          <!-- 文本答案 -->
          <div v-else-if="question.type === 'text'">
            <el-input 
              v-model="answerForm.text" 
              type="textarea" 
              :rows="3"
              placeholder="请输入您的答案"
            ></el-input>
          </div>
          
          <!-- 文件上传 -->
          <div v-else-if="question.type === 'file'">
            <el-upload
              action="#"
              :auto-upload="false"
              :on-change="handleFileChange"
              :limit="1"
            >
              <el-button type="primary">选择文件</el-button>
              <template #tip>
                <div class="el-upload__tip">
                  请上传音频文件，大小不超过10MB
                </div>
              </template>
            </el-upload>
          </div>
          
          <el-button 
            type="primary" 
            @click="submitAnswer"
            :loading="loading"
            :disabled="isSubmitted || !canSubmit"
            style="margin-top: 15px"
          >
            提交答案
          </el-button>
        </el-form>
      </div>
    </div>
    
    <div v-if="feedback" class="feedback-section">
      <el-alert
        :title="feedback"
        :type="isCorrect ? 'success' : 'error'"
        :closable="false"
        show-icon
      ></el-alert>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { questionApi } from '@/api'
import { ElMessage } from 'element-plus'

const props = defineProps({
  question: {
    type: Object,
    required: true
  }
})

// 答案表单
const answerForm = reactive({
  choice: '',
  text: '',
  file: null
})

// 状态
const loading = ref(false)
const status = ref('')  // 'correct', 'incorrect', 'pending', ''
const feedback = ref('')
const isSubmitted = ref(false)

// 计算属性
const isCorrect = computed(() => status.value === 'correct')
const isIncorrect = computed(() => status.value === 'incorrect')
const tagType = computed(() => {
  switch(status.value) {
    case 'correct': return 'success'
    case 'incorrect': return 'danger'
    case 'pending': return 'warning'
    default: return 'info'
  }
})
const statusText = computed(() => {
  switch(status.value) {
    case 'correct': return '正确'
    case 'incorrect': return '错误'
    case 'pending': return '待评审'
    default: return '未提交'
  }
})

// 判断是否可以提交
const canSubmit = computed(() => {
  if (isSubmitted.value) return false
  
  switch(props.question.type) {
    case 'choice':
      return !!answerForm.choice
    case 'text':
      return !!answerForm.text.trim()
    case 'file':
      return !!answerForm.file
    default:
      return false
  }
})

// 文件上传处理
const handleFileChange = (file) => {
  answerForm.file = file.raw
}

// 提交答案
const submitAnswer = async () => {
  if (!canSubmit.value) {
    ElMessage.warning('请完成答案再提交')
    return
  }
  
  loading.value = true
  
  try {
    // 准备答案数据
    const formData = new FormData()
    
    switch(props.question.type) {
      case 'choice':
        formData.append('answer', answerForm.choice)
        break
      case 'text':
        formData.append('answer', answerForm.text)
        break
      case 'file':
        formData.append('answer', answerForm.file)
        break
    }
    
    // 发送答案到服务器
    const response = await questionApi.submitAnswer(props.question._id, formData)
    
    // 处理响应
    if (response.needTeacherCheck) {
      status.value = 'pending'
      feedback.value = '您的回答已提交，等待教师评审'
    } else {
      status.value = response.correct ? 'correct' : 'incorrect'
      feedback.value = response.feedback || (response.correct ? '回答正确！' : '回答错误，请检查后重试')
    }
    
    isSubmitted.value = true
    ElMessage.success('答案已提交')
    
  } catch (error) {
    console.error('提交答案失败:', error)
    ElMessage.error('提交失败: ' + (error.response?.data?.message || '未知错误'))
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.question-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 20px;
  transition: all 0.3s ease;
}

.question-card.correct {
  border-left: 4px solid #67c23a;
}

.question-card.incorrect {
  border-left: 4px solid #f56c6c;
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.question-title {
  font-size: 18px;
  font-weight: bold;
  color: #303133;
}

.question-desc {
  margin-bottom: 15px;
  color: #606266;
  line-height: 1.6;
}

.audio-section {
  margin: 15px 0;
  display: flex;
  justify-content: center;
}

.audio-section audio {
  width: 100%;
  max-width: 500px;
}

.answer-section {
  margin-top: 20px;
}

.feedback-section {
  margin-top: 20px;
}
</style> 