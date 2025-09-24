<template>
  <div
    class="score-panel"
    :class="{ shaking: isShaking }"
    :style="panelStyle"
    @mousedown="startDrag"
    @touchstart.prevent="startDrag"
  >
    <div class="score-panel__header">
      <span>小组排名</span>
      <button class="score-panel__close" @click.stop="visible = false">×</button>
    </div>
    <div class="score-panel__content" v-if="visible">
      <transition-group name="group-rank" tag="ul" class="group-list">
        <li v-for="(g, gi) in sortedGroups" :key="g.id">
          <span class="icon group-rank-icon">{{ getGroupRankIcon(gi) }}</span>
          <span class="group-name">{{ g.name }}</span>
          <span class="group-score" style="flex-grow: 1; text-align: right;">{{ g.totalScore }}</span>
        </li>
      </transition-group>
      <div class="divider"></div>
      <div class="sub-title">组内排名(前五)</div>
      <transition-group name="rank" tag="ul" class="user-list">
        <li
          v-for="(u, idx) in topFiveUsers"
          :key="u._id"
          class="user-item"
          :class="{ improved: improvingIdsSet.has(u._id) }"
        >
          <span class="icon user-rank-icon">{{ getUserRankIcon(idx) }}</span>
          <span alt="avatar" class="avatar">{{ u.avatar }}</span>
          <span class="user-name">{{ u.name || u.username || u._id }}</span>
          <span class="user-score">{{ u.score || 0 }}</span>
        </li>
      </transition-group>
    </div>
  </div>
  <div v-if="!visible" class="score-panel__mini" :style="panelStyle" @click="visible = true">分数</div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { userApi } from '@/api'
import { socket } from '@/plugins/socket'
import { useUserStore } from '@/store/useUserStore'

const userStore = useUserStore()

const visible = ref(true)
const isShaking = ref(false)

// 拖拽与位置（默认左上角）
const position = ref({ x: 12, y: 12 })
const dragging = ref(false)
const dragStart = ref({ x: 0, y: 0 })
const pointerStart = ref({ x: 0, y: 0 })

const panelStyle = computed(() => ({
  position: 'fixed',
  left: position.value.x + 'px',
  top: position.value.y + 'px',
  zIndex: 1000
}))

const startDrag = (e) => {
  dragging.value = true
  const isTouch = e.type === 'touchstart'
  const point = isTouch ? e.touches[0] : e
  pointerStart.value = { x: point.clientX, y: point.clientY }
  dragStart.value = { x: position.value.x, y: position.value.y }
  window.addEventListener('mousemove', onDrag)
  window.addEventListener('mouseup', endDrag)
  window.addEventListener('touchmove', onDrag, { passive: false })
  window.addEventListener('touchend', endDrag)
}

const onDrag = (e) => {
  if (!dragging.value) return
  const isTouch = e.type === 'touchmove'
  const point = isTouch ? e.touches[0] : e
  const dx = point.clientX - pointerStart.value.x
  const dy = point.clientY - pointerStart.value.y
  position.value = { x: dragStart.value.x + dx, y: dragStart.value.y + dy }
}

const endDrag = () => {
  dragging.value = false
  window.removeEventListener('mousemove', onDrag)
  window.removeEventListener('mouseup', endDrag)
  window.removeEventListener('touchmove', onDrag)
  window.removeEventListener('touchend', endDrag)
}

// 组与用户数据
const groups = ref([
  { id: "1", name: '组一', users: [], totalScore: 0 },
  { id: "2", name: '组二', users: [], totalScore: 0 },
  { id: "3", name: '组三', users: [], totalScore: 0 },
  { id: "4", name: '组四', users: [], totalScore: 0 }
])

const users = ref([])
const refreshingUsers = ref(false)
// 排名变化追踪
const previousRankById = ref(new Map())
const improvingIdsSet = ref(new Set())

const sortedGroups = computed(() => {
  return [...groups.value].sort((a, b) => b.totalScore - a.totalScore)
})

const topFiveUsers = computed(() => {
  const all = users.value
  const group = userStore.userGroup
  const groupUsers = all.filter(u => u.group === group)
  return [...groupUsers]
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 5)
})

const triggerShake = () => {
  isShaking.value = true
  setTimeout(() => (isShaking.value = false), 300)
}

// 名次图标（可根据需要替换为 emoji 或图标字体）
const getUserRankIcon = (idx) => {
  if (idx === 0) return '👑'
  if (idx === 1) return '🥈'
  if (idx === 2) return '🥉'
  if( idx === 3) return '🏅'
  if( idx === 4) return '🎖️'
  if(idx === 5) return '⭐'

  return String(idx + 1)
}

const getGroupRankIcon = (idx) => {
  if (idx === 0) return '👑'
  if (idx === 1) return '🥈'
  if (idx === 2) return '🥉'
  if( idx === 3) return '🏅'
  return String(idx + 1)
}

// ==================== 数据获取 ====================
const fetchUsers = async () => {
  try {
    refreshingUsers.value = true
    const usersData = await userApi.getUsers()

    // 重置分组数据
    groups.value.forEach(group => {
      group.users = []
      group.totalScore = 0
    })

    // 按组分配用户并计算总分
    users.value = usersData
    usersData.forEach(user => {
        // console.log(user)
      const group = groups.value.find(g => g.id === user.group)
    //   console.log('group',group)
      if (group) {
        group.users.push(user)
        group.totalScore += user.score || 0
      }
    })

    // 计算并标记排名上升（仅当前组，前五关注）
    const currentGroupId = userStore.userGroup
    const groupUsersSorted = users.value
      .filter(u => u.group === currentGroupId)
      .sort((a, b) => (b.score || 0) - (a.score || 0))

    const newRanks = new Map()
    groupUsersSorted.forEach((u, idx) => newRanks.set(u._id, idx))

    const updatedImproving = new Set(improvingIdsSet.value)
    groupUsersSorted.slice(0, 5).forEach((u) => {
      const prev = previousRankById.value.get(u._id)
      const now = newRanks.get(u._id)
      if (typeof prev === 'number' && typeof now === 'number' && now < prev) {
        updatedImproving.add(u._id)
        setTimeout(() => {
          const temp = new Set(improvingIdsSet.value)
          temp.delete(u._id)
          improvingIdsSet.value = temp
        }, 1200)
      }
    })
    improvingIdsSet.value = updatedImproving
    previousRankById.value = newRanks

    triggerShake()
  } catch (error) {
    console.error('ScorePanel: 获取用户数据失败:', error)
  } finally {
    refreshingUsers.value = false
  }
}

// 监听 socket 事件
const onQuestionUpdate = () => {
  fetchUsers()
}

onMounted(() => {
  fetchUsers()
  if (socket.value) {
    socket.value.on('question:update', onQuestionUpdate)
  }
})

onBeforeUnmount(() => {
  if (socket.value) {
    socket.value.off('question:update', onQuestionUpdate)
  }
})
</script>

<style scoped>
.score-panel {
  width: 260px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  user-select: none;
  cursor: move;
  backdrop-filter: blur(6px);
}

.score-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  font-weight: 600;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.score-panel__close {
  background: transparent;
  color: #fff;
  border: none;
  font-size: 16px;
  cursor: pointer;
}

.score-panel__content {
  padding: 10px 12px 12px 12px;
}

.group-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.group-list li {
  display: flex;
  align-items: center;
  /* justify-content: space-between; */
  padding: 6px 0;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.15);
}

.group-list .icon,
.user-list .icon {
  width: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-right: 6px;
}

/* 小组排名位置变化过渡（FLIP） */
.group-rank-move {
  transition: transform 1500ms ease;
}
.group-rank-enter-active,
.group-rank-leave-active {
  transition: all 1500ms ease;
}
.group-rank-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}
.group-rank-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

.divider {
  height: 8px;
}

.sub-title {
  font-size: 13px;
  opacity: 0.9;
  margin: 6px 0 8px;
}

.user-list {
  list-style: none;
  padding: 0;
  margin: 0;
  
}
.user-list li {
    border-bottom: 1px dashed rgba(255, 255, 255, 0.15)
}

.user-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
}

/* 排名变化过渡（FLIP） */
.rank-move {
  transition: transform 1500ms ease;
}
.rank-enter-active,
.rank-leave-active {
  transition: all 1500ms ease;
}
.rank-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}
.rank-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

/* 排名上升高亮 */
.improved {
  animation: popHighlight 1.2s ease;
}
@keyframes popHighlight {
  0%   { background: rgba(46, 204, 113, 0.25); }
  40%  { background: rgba(46, 204, 113, 0.15); transform: scale(1.02); }
  100% { background: transparent; transform: scale(1); }
}

.avatar {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  object-fit: cover;
}

.user-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-score {
  font-variant-numeric: tabular-nums;
}

.shaking {
  animation: shake 0.6s ease;
}

@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}

.score-panel__mini {
  position: fixed;
  left: 12px;
  top: 12px;
  z-index: 1000;
  background: rgba(0,0,0,0.7);
  color: #fff;
  padding: 6px 10px;
  border-radius: 16px;
  cursor: pointer;
  user-select: none;
}
</style>

