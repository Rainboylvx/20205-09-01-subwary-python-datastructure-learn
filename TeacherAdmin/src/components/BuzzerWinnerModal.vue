<template>
  <el-dialog
    title="抢答成功"
    v-model="dialogVisible"
    width="30%"
    :before-close="handleClose"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :show-close="false"
  >
    <div class="winner-content">
      <div class="winner-emoji">
        <span class="emoji">🎉</span>
      </div>
      
      <div class="winner-info">
        <div class="winner-avatar">{{ winner.avatar }}</div>
        <div class="winner-name">{{ winner.name }}</div>
        <div class="winner-group">{{ groupDisplayName }}</div>
      </div>
      
      <div class="winner-time">
        <p>抢答时间: {{ formattedTimestamp }}</p>
      </div>
    </div>
    
    <div class="score-adjustment">
      <span>分数调整:</span>
      <el-input-number 
        v-model="scoreAdjustment" 
        :min="-5" 
        :max="5" 
        size="default"
        :step="1"
      />
    </div>
    
    <template #footer>
      <span class="dialog-footer">
        <el-button type="success" @click="handleAccept">接受</el-button>
        <el-button type="danger" @click="handleReject">打回</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import confetti from 'canvas-confetti'

const props = defineProps({
  winner: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close'])

const dialogVisible = ref(true)
const scoreAdjustment = ref(0)

// 计算组名显示
const groupDisplayName = computed(() => {
  const groupMap = {
    'audio': '声音组',
    'video': '视频组',
    'image': '图像组',
    'text': '文字组'
  }
  return groupMap[props.winner.group] || props.winner.group
})

// 格式化时间戳
const formattedTimestamp = computed(() => {
  if (!props.winner.timestamp) return ''
  const date = new Date(props.winner.timestamp)
  return date.toLocaleTimeString()
})

// 处理关闭对话框
const handleClose = () => {
  dialogVisible.value = false
  emit('close', 'cancel')
}

// 处理接受答案
const handleAccept = () => {
  dialogVisible.value = false
  emit('close', 'accept', scoreAdjustment.value)
}

// 处理拒绝答案
const handleReject = () => {
  dialogVisible.value = false
  emit('close', 'reject')
}

// 显示彩带效果
onMounted(() => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
  })
})
</script>

<style scoped>
.winner-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
}

.winner-emoji {
  font-size: 48px;
  margin-bottom: 16px;
}

.winner-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: #e6f7ff;
  color: #1890ff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
  margin-bottom: 10px;
}

.winner-name {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 5px;
}

.winner-group {
  color: #909399;
  margin-bottom: 10px;
}

.winner-time {
  margin-top: 10px;
  color: #909399;
}

.score-adjustment {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
}

.emoji {
  animation: bounce 1s infinite alternate;
}

@keyframes bounce {
  from {
    transform: translateY(0px);
  }
  to {
    transform: translateY(-10px);
  }
}
</style> 