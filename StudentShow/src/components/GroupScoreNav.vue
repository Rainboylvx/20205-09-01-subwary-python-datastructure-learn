<template>
  <div class="group-score-nav ">
    <div class="score-header">
      <h3 class="lg:text-2xl md:text-sm underline text-gray-800">小组总分排行</h3>
    </div>
    <ul>
      <li 
        v-for="(group, index) in groups" 
        :key="index" 
        :class="{ 
          active: activeGroup === group.name,
          'first-place': index === 0,
          'second-place': index === 1,
          'third-place': index === 2,
          'fourth-place': index === 3
        }"
      >
        <span class="rank-emoji">
          {{ index === 0 ? '🏆' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅' }}
        </span>
        <span class="rank-number">{{ index + 1 }}</span>
        <span class="group-name">{{ group.displayName }}</span>
        <span class="score">{{ group.totalScore }}分</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useUserStore } from '@/store/useUserStore'

// 当前激活的组
const activeGroup = ref(null)

// 引入用户状态管理
const userStore = useUserStore()

// 组信息及分数计算
const groups = computed(() => {
  // 如果没有用户数据，返回空数组
  if (!userStore.allUsers || userStore.allUsers.length === 0) {
    return []
  }
  
  // 定义组信息
  const groupData = [
    { name: 'audio', displayName: '声音组', totalScore: 0, members: [] },
    { name: 'video', displayName: '视频组', totalScore: 0, members: [] },
    { name: 'image', displayName: '图像组', totalScore: 0, members: [] },
    { name: 'text', displayName: '文字组', totalScore: 0, members: [] }
  ]
  
  // 根据用户数据计算各组得分
  userStore.allUsers.forEach(user => {
    const group = groupData.find(g => g.name === user.group)
    if (group) {
      group.members.push(user)
      group.totalScore += user.score || 0
    }
  })
  
  // 按总分降序排序
  return groupData.sort((a, b) => b.totalScore - a.totalScore)
})

// 当前用户所在组设为激活
watch(() => userStore.userGroup, (newGroup) => {
  if (newGroup) {
    activeGroup.value = newGroup
  }
}, { immediate: true })

// 当allUsers数据更新时，重新计算总分
watch(() => userStore.allUsers, () => {
  console.log('StudentShow GroupScoreNav.vue: 用户数据已更新，重新计算总分')
}, { deep: true })

onMounted(() => {
  // 初始化时设置当前用户组为激活
  if (userStore.userGroup) {
    activeGroup.value = userStore.userGroup
  }
})
</script>

<style scoped>
.group-score-nav {
  /* position: fixed; */
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  /* box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); */
  padding: 5px 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100000;

}

.score-header {
  margin-right: 15px;
  padding-right: 15px;
  border-right: 1px solid #eee;
  white-space: nowrap;
}

.score-header h3 {
  margin: 0;
  /* font-size: 14px; */
  /* color: #303133; */
}

.group-score-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 10px;
}

.group-score-nav li {
  padding: 6px 10px;
  border-radius: 20px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  white-space: nowrap;
}

.rank-emoji {
  font-size: 16px;
}

.rank-number {
  font-weight: bold;
  width: 12px;
  text-align: center;
}

.group-name {
  margin-right: 2px;
}

.score {
  font-weight: bold;
}

/* 排名样式 */
li.first-place {
  background-color: rgba(247, 186, 42, 0.2);
  border: 1px solid #f7ba2a;
}

li.second-place {
  background-color: rgba(144, 147, 153, 0.2);
  border: 1px solid #909399;
}

li.third-place {
  background-color: rgba(205, 127, 50, 0.2);
  border: 1px solid #cd7f32;
}

li.fourth-place {
  background-color: rgba(103, 194, 58, 0.2);
  border: 1px solid #67c23a;
}

.group-score-nav li.active {
  transform: scale(1.05);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  font-weight: bold;
}
</style> 