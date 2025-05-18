<template>
  <transition name="fade">
    <div v-if="buzzerActive || hasWon" class="buzzer-overlay">
      <div class="buzzer-card">
        <div class="buzzer-title">
          <span v-if="mergedBuzzerInfo">{{ mergedBuzzerInfo.title || '抢答' }}</span>
          <span v-else>抢答</span>
        </div>
        
        <button 
          class="buzzer-button" 
          :class="{ 'won': hasWon }"
          :disabled="disabled || hasWon" 
          @click="handleBuzz"
        >
          {{ buttonText }}
        </button>
        
        <div class="buzzer-info" v-if="mergedBuzzerInfo && mergedBuzzerInfo.description">
          {{ mergedBuzzerInfo.description }}
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed, ref, onMounted, watch, onBeforeUnmount } from 'vue'
import { buzzerApi } from '@/api'
import { useStageStore } from '@/store/useStageStore'
import { ElMessage } from 'element-plus'
import { socket } from '@/plugins/socket'

console.log('StudentShow BuzzerButton.vue: 组件初始化')

/**
 * 组件属性定义
 * @property {Boolean} disabled - 是否禁用按钮（外部控制）
 * @property {Object} buzzerInfo - 抢答信息对象，包含id、title和description
 */
const props = defineProps({
  disabled: {
    type: Boolean,
    default: false
  },
  buzzerInfo: {
    type: Object,
    default: null
  }
})

// 使用阶段状态管理
const stageStore = useStageStore()

// 内部抢答信息，由socket事件更新
const internalBuzzerInfo = ref(null)

/**
 * 合并props中的buzzerInfo和内部的internalBuzzerInfo
 * 优先使用props中的值
 */
const mergedBuzzerInfo = computed(() => {
  return props.buzzerInfo || internalBuzzerInfo.value
})

/**
 * 计算按钮显示的文本
 * 根据抢答状态显示不同文字
 */
const buttonText = computed(() => {
  if (stageStore.hasWon) return '抢答成功！'
  return '抢答'
})

/**
 * 计算当前用户是否抢答成功
 * 从阶段状态管理中获取
 */
const hasWon = computed(() => stageStore.hasWon)

/**
 * 获取抢答按钮是否激活状态
 */
const buzzerActive = computed(() => stageStore.buzzerActive)

/**
 * 监听抢答按钮状态变化
 */
watch(() => stageStore.buzzerActive, (newValue) => {
  console.log('StudentShow BuzzerButton.vue: 抢答按钮状态变化 -', newValue ? '激活' : '禁用')
})

/**
 * 监听抢答结果状态变化
 */
watch(() => stageStore.hasWon, (newValue) => {
  console.log('StudentShow BuzzerButton.vue: 抢答结果状态变化 -', newValue ? '已获胜' : '未获胜')
})

/**
 * 组件挂载后设置Socket监听
 */
onMounted(() => {
  console.log('StudentShow BuzzerButton.vue: 组件已挂载 - 抢答按钮状态:', stageStore.buzzerActive, '抢答结果:', stageStore.hasWon)
  
  // 监听抢答信息
  if (socket.value) {
    console.log('StudentShow BuzzerButton.vue: 设置抢答信息监听器')
    socket.value.on('buzzer:start', handleBuzzerStart)
    socket.value.on('buzzer:result', handleBuzzerResult)
  }
})

/**
 * 组件卸载前清除Socket监听
 */
onBeforeUnmount(() => {
  console.log('StudentShow BuzzerButton.vue: 移除抢答信息监听器')
  if (socket.value) {
    socket.value.off('buzzer:start', handleBuzzerStart)
    socket.value.off('buzzer:result', handleBuzzerResult)
  }
})

/**
 * 处理抢答开始事件
 * @param {Object} data - 抢答信息数据
 */
const handleBuzzerStart = (data) => {
  console.log('StudentShow BuzzerButton.vue: 收到抢答开始事件', data)
  internalBuzzerInfo.value = {
    id: data.id,
    title: data.title || '抢答',
    description: data.description || ''
  }
}

/**
 * 处理抢答结果事件
 * @param {Object} data - 抢答结果数据
 */
const handleBuzzerResult = (data) => {
  console.log('StudentShow BuzzerButton.vue: 收到抢答结果事件', data)
  // 判断当前用户是否为获胜者
  const userId = localStorage.getItem('userId')
  if (data.winner === userId) {
    // 显示成功消息
    ElMessage.success('恭喜您抢答成功！')
  } else if (data.winner) {
    // 如果有其他获胜者
    ElMessage.info(`用户 ${data.winnerName || data.winner} 抢答成功`)
  }
}

/**
 * 处理抢答按钮点击事件
 * 发送抢答请求到服务器并显示结果通知
 */
const handleBuzz = async () => {
  try {
    const buzzerInfoToUse = mergedBuzzerInfo.value
    console.log('StudentShow BuzzerButton.vue: 用户点击抢答按钮', buzzerInfoToUse?.id)
    // 调用API发送抢答请求，如果有抢答ID则一并发送
    await buzzerApi.buzz(buzzerInfoToUse?.id)
    console.log('StudentShow BuzzerButton.vue: 抢答请求已成功发送')
    // 显示成功消息
    ElMessage.success('抢答已提交！')
  } catch (error) {
    // 显示错误消息，优先使用服务器返回的错误信息
    const errorMsg = '抢答失败：' + (error.response?.data?.message || '未知错误')
    console.error('StudentShow BuzzerButton.vue: 抢答请求失败:', errorMsg, error)
    ElMessage.error(errorMsg)
  }
}
</script>

<style scoped>
/* 遮罩层样式 */
.buzzer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

/* 卡片样式 */
.buzzer-card {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 30px;
  width: 300px;
  max-width: 90%;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 标题样式 */
.buzzer-title {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #303133;
}

/* 按钮样式 */
.buzzer-button {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background-color: #F56C6C; /* 默认为红色 */
  color: white;
  font-size: 24px;
  font-weight: bold;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 10px 0;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.buzzer-button:hover:not(:disabled) {
  transform: scale(1.05);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
}

.buzzer-button:active:not(:disabled) {
  transform: scale(0.98);
}

.buzzer-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* 抢答成功状态样式 */
.buzzer-button.won {
  background-color: #409EFF; /* 成功时变为蓝色 */
  transform: scale(1.05);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
}

/* 抢答信息样式 */
.buzzer-info {
  margin-top: 20px;
  font-size: 14px;
  color: #606266;
  max-width: 100%;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style> 