<template>
  <div class="app-container">
    <teacher-control />
    
    <full-page ref="fullpage" :options="options" id="fullpage">
      <!-- 声音组 Section -->
      <div class="section" data-anchor="audio">
        <div class="section-content">
          <group-panel :group="groups[0]" />
        </div>
      </div>
      
      <!-- 视频组 Section -->
      <div class="section" data-anchor="video">
        <div class="section-content">
          <group-panel :group="groups[1]" />
        </div>
      </div>
      
      <!-- 图像组 Section -->
      <div class="section" data-anchor="image">
        <div class="section-content">
          <group-panel :group="groups[2]" />
        </div>
      </div>
      
      <!-- 文字组 Section -->
      <div class="section" data-anchor="text">
        <div class="section-content">
          <group-panel :group="groups[3]" />
        </div>
      </div>
    </full-page>
    
    <!-- 导航菜单 -->
    <nav-menu 
      :menu-items="menuItems"
      :current-index="currentSectionIndex"
      @navigate="navigateToSection"
    />
    
    <!-- 抢答弹窗 -->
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
import NavMenu from '@/components/NavMenu.vue'
import { createFullpageConfig } from '@/utils/fullpageConfig'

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

// fullpage实例引用
const fullpage = ref(null)

// 当前section索引
const currentSectionIndex = ref(0)

// 导航菜单项
const menuItems = ['声音组', '视频组', '图像组', '文字组']

// 导航到指定section
const navigateToSection = (index) => {
  if (fullpage.value) {
    fullpage.value.api.moveTo(index + 1)
    currentSectionIndex.value = index
    
    // 通过socket同步导航状态到其他终端
    if (socket.value && socket.value.connected) {
      socket.value.emit('navigation:sync', { sectionIndex: index })
      console.log('发送导航同步事件:', index)
    }
  }
}

// fullpage配置
const options = createFullpageConfig((index) => {
  // 只有当索引变化时才更新并同步
  if (currentSectionIndex.value !== index) {
    currentSectionIndex.value = index
    
    // 通过socket同步导航状态到其他终端
    if (socket.value && socket.value.connected) {
      socket.value.emit('navigation:sync', { sectionIndex: index })
      console.log('发送导航同步事件(滚动触发):', index)
    }
  }
}, ['audio', 'video', 'image', 'text'])

onMounted(async () => {
  // 设置认证令牌并连接Socket
  localStorage.setItem('token', TEACHER_AUTH_TOKEN)
  setAuthToken(TEACHER_AUTH_TOKEN)
  connectSocket()
  
  // 初始化数据
  await store.init()
  
  // 添加导航同步事件监听
  socket.value.on('navigation:update', ({ sectionIndex, sourceId }) => {
    console.log(`收到导航同步事件: section ${sectionIndex}, 来源: ${sourceId}`)
    
    // 如果当前section不同，则更新
    if (currentSectionIndex.value !== sectionIndex && fullpage.value) {
      // 使用fullpage API切换section
      fullpage.value.api.moveTo(sectionIndex + 1)
      currentSectionIndex.value = sectionIndex
    }
  })
})

// 在组件卸载时移除事件监听
onUnmounted(() => {
  if (socket.value) {
    socket.value.off('navigation:update')
  }
})
</script>

<style scoped>
.app-container {
  position: relative;
  width: 100%;
  height: 100vh;
}

/* Teacher Control固定在顶部 */


/* 调整fullpage的内容区域，避免被顶部控制栏覆盖 */
.section {
  padding-top: 60px;
  max-width: 100vw;
  padding-left: 30px;
  padding-right: 30px;
  
}
.section-content {
  
  
}


/* 确保GroupPanel充满整个section */
:deep(.group-panel) {
  height: calc(100vh - 60px);
  max-height: 100%;
  overflow: auto;
}
</style> 