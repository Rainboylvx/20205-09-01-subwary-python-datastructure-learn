<template>
  <div class="question-card">
    <div class="question-header">
      <div class="question-title">{{ question.title }}</div>
      <div 
        class="question-status" 
        :class="{
          'status-pending': question.status === 'pending',
          'status-completed': question.status === 'completed',
          'status-rejected': question.status === 'rejected'
        }"
      >
        {{ statusText }}
      </div>
    </div>
    
    <div class="question-content">
      <p class="question-desc">{{ question.description }}</p>
      
      <div v-if="question.answeredBy" class="answer-info">
        <div class="user-info">
          <span>回答者: {{ question.answeredBy.name }}</span>
        </div>
      </div>
    </div>
    
    <div class="question-actions" v-if="question.status === 'pending'">
      <div class="score-adjustment">
        <el-input-number 
          v-model="scoreAdjustment" 
          :min="-5" 
          :max="5" 
          size="small"
          :step="1"
        />
        <span class="score-label">分数调整</span>
      </div>
      
      <div class="action-buttons">
        <el-button 
          type="success" 
          size="small" 
          @click="handleJudge('completed')"
        >
          接受
        </el-button>
        <el-button 
          type="danger" 
          size="small" 
          @click="handleJudge('rejected')"
        >
          打回
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  question: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['judge'])

// 分数调整值
const scoreAdjustment = ref(0)

// 问题状态文本
const statusText = computed(() => {
  const statusMap = {
    'pending': '待审核',
    'active': '进行中',
    'completed': '已通过',
    'rejected': '已拒绝'
  }
  return statusMap[props.question.status] || '未知'
})

// 处理评判问题
const handleJudge = (status) => {
  emit('judge', props.question._id, status, scoreAdjustment.value)
}
</script>

<style scoped>
.question-card {
  border: 1px solid #ebeef5;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  background-color: #ffffff;
}

.question-desc {
  margin-bottom: 8px;
  color: #606266;
}

.answer-info {
  font-size: 14px;
  color: #909399;
  margin-top: 8px;
}

.question-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px dashed #ebeef5;
}

.score-adjustment {
  display: flex;
  align-items: center;
}

.score-label {
  margin-left: 8px;
  color: #909399;
  font-size: 14px;
}
</style> 