<template>
  <div id="fp-nav-menu" class="fp-custom-menu bg-gradient-to-r bg-gray-300">
    <div class="menu-container">
      <div class="user-info">
        <div class="user-avatar">{{ userAvatar }}</div>
        <div class="user-details">
          <div class="user-name">{{ userName }}</div>
          <div class="user-group">{{ userGroupDisplayName }}</div>
        </div>
        <div class="user-score">
          <span class="score-label">积分:</span>
          <span class="score-value">{{ userScore }}</span>
        </div>
        <div class="user-stage">
          <span class="stage-label">阶段:</span>
          <span class="stage-value">{{ currentStage }}</span>
        </div>
      </div>
      <div class="menu-divider"></div>
      <GroupScoreNav v-if="userStore.isLoggedIn" />
      <!-- <div class="menu-title border border-amber-400 px-2.5 py-1 rounded-md">点击翻页:</div>
      <ul>
        <li v-for="(item, index) in menuItems" :key="index" 
            :class="{ active: currentIndex === index }"
            @click="navigateToSection(index)">
          <span class="menu-bullet"></span>
          <span class="menu-text">{{ item }}</span>
        </li>
      </ul> -->
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '@/store/useUserStore'
import { useStageStore } from '@/store/useStageStore'
import GroupScoreNav from '@/components/GroupScoreNav.vue'

/**
 * 组件属性定义
 */
const props = defineProps({
  // 菜单项数据
  menuItems: {
    type: Array,
    required: true
  },
  // 当前活动章节索引
  currentIndex: {
    type: Number,
    default: 0
  }
})

/**
 * 定义事件
 */
const emit = defineEmits(['navigate'])

/**
 * 导航到指定的章节
 * @param {number} index - 章节索引
 */
const navigateToSection = (index) => {
  emit('navigate', index)
}

// 获取用户信息
const userStore = useUserStore()

// 用户信息计算属性
const userName = computed(() => userStore.userName)
const userAvatar = computed(() => userStore.userAvatar)
const userScore = computed(() => userStore.currentUser?.score || 0)
const userGroup = computed(() => userStore.userGroup)

// 用户组显示名称映射
const userGroupDisplayName = computed(() => {
  const groupMap = {
    'audio': '声音组',
    'video': '视频组',
    'image': '图像组',
    'text': '文字组'
  }
  return groupMap[userGroup.value] || userGroup.value
})

const stageStore = useStageStore()
const currentStage = computed(() => stageStore.currentStage)

</script>

<style scoped>
/* 自定义菜单样式 */
.fp-custom-menu {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  z-index: 100;
  transition: all 0.3s ease;
  padding: 8px 0;
}

.fp-custom-menu:hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
}

.menu-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
}

/* 用户信息样式 */
.user-info {
  display: flex;
  align-items: center;
  margin-right: 15px;
  padding-right: 15px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #409eff;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  margin-right: 10px;
}

.user-details {
  margin-right: 15px;
}

.user-name {
  font-weight: bold;
  color: #303133;
  font-size: 14px;
}

.user-group {
  font-size: 12px;
  color: #606266;
}

.user-score {
  font-size: 14px;
  background-color: #f0f9eb;
  color: #67c23a;
  padding: 2px 8px;
  border-radius: 12px;
  display: flex;
  align-items: center;
}

.score-label {
  margin-right: 4px;
  font-size: 12px;
}

.score-value {
  font-weight: bold;
}

.menu-divider {
  width: 1px;
  height: 24px;
  background-color: #dcdfe6;
  margin: 0 15px;
}

.menu-title {
  font-weight: bold;
  margin-right: 15px;
  white-space: nowrap;
}

.fp-custom-menu ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
}

.fp-custom-menu li {
  padding: 6px 15px;
  margin: 0 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  border-radius: 20px;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.fp-custom-menu li:hover {
  background-color: #ecf5ff;
}

.fp-custom-menu li.active {
  background-color: #ecf5ff;
  color: #409eff;
}

.menu-bullet {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #c0c4cc;
  margin-right: 8px;
}

.fp-custom-menu li.active .menu-bullet {
  background-color: #409eff;
}

.menu-text {
  font-size: 14px;
}

/* 响应式样式 */
@media (max-width: 768px) {
  .fp-custom-menu {
    padding: 5px 0;
  }
  
  .menu-container {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .user-info {
    width: 100%;
    margin-bottom: 8px;
    padding-bottom: 8px;
    border-bottom: 1px solid #ebeef5;
    justify-content: space-between;
    padding-right: 0;
  }
  
  .menu-divider {
    display: none;
  }
  
  .menu-title {
    margin-bottom: 5px;
    margin-right: 0;
  }
  
  .fp-custom-menu ul {
    width: 100%;
    justify-content: space-between;
  }
  
  .fp-custom-menu li {
    padding: 4px 8px;
    margin: 2px;
    font-size: 12px;
  }
  
  .menu-text {
    font-size: 12px;
  }
  
  .menu-bullet {
    width: 6px;
    height: 6px;
  }
}
</style> 