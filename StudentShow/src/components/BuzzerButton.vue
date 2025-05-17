<template>
  <button 
    class="buzzer-button" 
    :class="{ 'won': hasWon }"
    :disabled="disabled || hasWon" 
    @click="handleBuzz"
  >
    {{ buttonText }}
  </button>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { buzzerApi } from '@/api'
import { useStageStore } from '@/store/useStageStore'
import { ElMessage } from 'element-plus'

console.log('StudentShow BuzzerButton.vue: 组件初始化')

/**
 * 组件属性定义
 * @property {Boolean} disabled - 是否禁用按钮（外部控制）
 */
const props = defineProps({
  disabled: {
    type: Boolean,
    default: false
  }
})

// 使用阶段状态管理
const stageStore = useStageStore()

/**
 * 计算按钮显示的文本
 * 根据抢答状态显示不同文字
 */
const buttonText = computed(() => {
  if (stageStore.hasWon) return '已抢答成功！'
  return '抢答'
})

/**
 * 计算当前用户是否抢答成功
 * 从阶段状态管理中获取
 */
const hasWon = computed(() => stageStore.hasWon)

watch(() => stageStore.buzzerActive, (newValue) => {
  console.log('StudentShow BuzzerButton.vue: 抢答按钮状态变化 -', newValue ? '激活' : '禁用')
})

watch(() => stageStore.hasWon, (newValue) => {
  console.log('StudentShow BuzzerButton.vue: 抢答结果状态变化 -', newValue ? '已获胜' : '未获胜')
})

onMounted(() => {
  console.log('StudentShow BuzzerButton.vue: 组件已挂载 - 抢答按钮状态:', stageStore.buzzerActive, '抢答结果:', stageStore.hasWon)
})

/**
 * 处理抢答按钮点击事件
 * 发送抢答请求到服务器并显示结果通知
 */
const handleBuzz = async () => {
  try {
    console.log('StudentShow BuzzerButton.vue: 用户点击抢答按钮')
    // 调用API发送抢答请求
    await buzzerApi.buzz()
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
/* 抢答成功状态样式 */
.buzzer-button.won {
  background-color: #67c23a; /* 成功绿色 */
  transform: scale(1.05); /* 轻微放大效果 */
}
</style> 