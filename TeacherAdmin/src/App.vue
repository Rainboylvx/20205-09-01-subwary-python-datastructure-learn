<template>
  <div class="container">
    <teacher-control />
    <div class="group-container">
      <group-panel v-for="group in groups" :key="group.name" :group="group" />
    </div>
    <buzzer-winner-modal v-if="showWinnerModal" :winner="buzzerState.winner" @close="handleWinnerAction" />
    <!-- 答案显示Modal -->
    <answer-modal />
  </div>
</template>

<script setup>
import { ref, onMounted, computed, onUnmounted } from 'vue'
import { useTeacherStore } from '@/stores/useTeacherStore'
import { connectSocket, setAuthToken, socket } from '@/plugins/socket'
import TeacherControl from '@/components/TeacherControl.vue'
import GroupPanel from '@/components/GroupPanel.vue'
import BuzzerWinnerModal from '@/components/BuzzerWinnerModal.vue'
import AnswerModal from '@/components/AnswerModal.vue'

// 假设教师默认登录，这里设置一个固定的认证令牌
// 实际应用中应该有登录流程
const TEACHER_AUTH_TOKEN = 'teacher_auth_token_for_demo'

const store = useTeacherStore()
const { groups, buzzerState } = store

// 是否显示抢答获胜者弹窗
const showWinnerModal = computed(() => {
  return buzzerState.active && buzzerState.winner !== null
})

// 处理抢答获胜者弹窗操作
const handleWinnerAction = (action, scoreAdjustment = 0) => {
  if (action === 'accept') {
    store.confirmBuzzerCorrect(scoreAdjustment)
  } else if (action === 'reject') {
    store.rejectBuzzer()
  } else {
    store.cancelBuzzer()
  }
}

onMounted(async () => {
  // 设置认证令牌并连接Socket
  localStorage.setItem('token', TEACHER_AUTH_TOKEN)
  setAuthToken(TEACHER_AUTH_TOKEN)
  connectSocket()
  
  // 初始化数据
  await store.init()
})
</script>

<style scoped>
/* 样式已在全局样式表中定义 */
</style> 