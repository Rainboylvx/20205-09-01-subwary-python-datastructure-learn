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
    
    <!-- 分数浮动窗口 -->
    <div 
      class="score-floating-card" 
      :style="scoreCardStyle" 
      ref="scoreCard"
      @mousedown="startDrag" 
      @touchstart="startDrag"
    >
      <div 
        class="score-header" 
        :style="{ cursor: 'move' }"
      >
        <h3>小组得分排行</h3>
      </div>
      <div class="score-body">
        <div class="score-list">
          <div 
            v-for="(group, index) in sortedGroupsByScore" 
            :key="group.name"
            class="score-item"
            :class="{'top-score': index === 0, 'second-score': index === 1, 'third-score': index === 2}"
          >
            <div class="score-rank">{{ index + 1 }}</div>
            <div class="score-group-name">{{ getGroupDisplayName(group.name) }}</div>
            <div class="score-value">{{ group.totalScore }}</div>
          </div>
        </div>
      </div>
    </div>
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

// 使用computed保持响应性
const groups = computed(() => store.groups)
const buzzerState = computed(() => store.buzzerState)
const computedGroup  = computed(() => 

  Object.entries(store.usersByGroup).map(([name, items]) => ({
    name,
    totalScore: items.reduce((sum, item) => sum + item.score, 0),
  }))
)


// 是否显示抢答获胜者弹窗
const showWinnerModal = computed(() => {
  return buzzerState.value.active && buzzerState.value.winner !== null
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

// 获取按分数排序的小组
const sortedGroupsByScore = computed(() => {
  //console.log(JSON.stringify(computedGroup.value,null,2))
  // 创建数组副本，避免直接修改store中的数据
  return [...computedGroup.value].sort((a, b) => b.totalScore - a.totalScore)
})

// 获取小组的中文显示名称
const getGroupDisplayName = (groupName) => {
  const displayNames = {
    'audio': '音频组',
    'video': '视频组',
    'image': '图像组',
    'text': '文本组'
  }
  return displayNames[groupName] || groupName
}

// 拖拽相关状态
const scoreCard = ref(null)
const isDragging = ref(false)
const dragStartX = ref(0)
const dragStartY = ref(0)
const scoreCardStyle = ref({
  right: '30px',
  top: '50%',
  transform: 'translateY(-50%)'
})
const cardPosition = ref({ x: 0, y: 50 })

// 开始拖拽
const startDrag = (e) => {
  // 如果点击的是输入元素或按钮，不触发拖拽
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.tagName === 'TEXTAREA') {
    return
  }
  
  // 阻止默认行为和冒泡
  e.preventDefault()
  e.stopPropagation()
  
  // 标记开始拖拽
  isDragging.value = true
  
  // 记录初始位置 (处理鼠标事件和触摸事件)
  if (e.type === 'touchstart') {
    dragStartX.value = e.touches[0].clientX
    dragStartY.value = e.touches[0].clientY
  } else {
    dragStartX.value = e.clientX
    dragStartY.value = e.clientY
  }
  
  // 添加移动和结束拖拽事件监听
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('touchmove', onDrag)
  document.addEventListener('mouseup', stopDrag)
  document.addEventListener('touchend', stopDrag)
}

// 拖拽过程
const onDrag = (e) => {
  if (!isDragging.value) return
  
  // 阻止默认行为
  e.preventDefault()
  
  let currentX, currentY
  
  // 处理鼠标事件和触摸事件
  if (e.type === 'touchmove') {
    currentX = e.touches[0].clientX
    currentY = e.touches[0].clientY
  } else {
    currentX = e.clientX
    currentY = e.clientY
  }
  
  // 计算移动的距离
  const deltaX = currentX - dragStartX.value
  const deltaY = currentY - dragStartY.value
  
  // 使用window宽高计算新位置百分比
  const cardRect = scoreCard.value.getBoundingClientRect()
  let newX = cardPosition.value.x - (deltaX / window.innerWidth * 100)
  let newY = cardPosition.value.y + (deltaY / window.innerHeight * 100)
  
  // 边界检查：确保卡片不会被拖出窗口
  newX = Math.max(0, Math.min(newX, 90)) // 保留至少10%可见
  newY = Math.max(10, Math.min(newY, 90)) // 保留至少10%可见
  
  // 更新位置
  cardPosition.value = { x: newX, y: newY }
  
  // 更新样式
  scoreCardStyle.value = {
    right: `${newX}%`,
    top: `${newY}%`,
    transform: 'translate(0, -50%)'
  }
  
  // 更新拖拽起始点，使移动更流畅
  dragStartX.value = currentX
  dragStartY.value = currentY
}

// 结束拖拽
const stopDrag = () => {
  isDragging.value = false
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchend', stopDrag)
}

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
  // 确保移除拖拽相关的事件监听器
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchend', stopDrag)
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

/* 分数浮动窗口样式 */
.score-floating-card {
  position: fixed;
  width: 220px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 100;
  overflow: hidden;
  transition: box-shadow 0.3s ease;
  user-select: none;
  cursor: move;
}

.score-floating-card:hover {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
}

.score-header {
  background: linear-gradient(135deg, #1890ff, #722ed1);
  color: white;
  padding: 15px;
  text-align: center;
  user-select: none;
  touch-action: none;
}

.score-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.score-body {
  padding: 15px;
}

.score-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.score-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 6px;
  background-color: #f5f7fa;
  transition: all 0.2s ease;
}

.score-item:hover {
  transform: translateX(5px);
  background-color: #e6f7ff;
}

.score-rank {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ccc;
  color: white;
  border-radius: 50%;
  font-weight: bold;
  font-size: 14px;
  margin-right: 10px;
}

.top-score .score-rank {
  background-color: #ffd700;
  box-shadow: 0 2px 6px rgba(255, 215, 0, 0.4);
}

.second-score .score-rank {
  background-color: #c0c0c0;
  box-shadow: 0 2px 6px rgba(192, 192, 192, 0.4);
}

.third-score .score-rank {
  background-color: #cd7f32;
  box-shadow: 0 2px 6px rgba(205, 127, 50, 0.4);
}

.score-group-name {
  flex: 1;
  font-weight: 500;
}

.score-value {
  font-weight: bold;
  font-size: 18px;
  color: #f56c6c;
}

.top-score .score-value {
  font-size: 20px;
  color: #ff4d4f;
}
</style> 