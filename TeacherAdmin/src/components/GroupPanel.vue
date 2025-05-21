<template>
  <div class="group-panel">
    <div class="group-header">
      <div class="group-title">
        <span>{{ group.displayName }}</span>
      </div>

      <!-- 组内用户分数展示 -->
      <div class="users-container">
        <div class="users-list">
          <div v-for="user in groupUsers" :key="user.id" class="user-card">
            <div class="user-avatar">{{ user.avatar }}</div>
            <div class="user-info">
              <span class="user-name">{{ user.name }}</span>
            </div>
            <div class="user-score">{{ user.score }}分</div>
          </div>

          <span v-if="groupUsers.length === 0" class="user-name">暂无学生</span>
        </div>
      </div>

      <span class="group-score">总分: {{ groupScore }}</span>
    </div>

    <div class="group-content">
      <!-- 问题卡片展示 -->
      <div class="section-wrapper">
        <div class="section-title">
          <h3 >探究列表</h3>
        </div>
        <div class="questions-list">
          <question-card v-for="question in groupQuestions" :key="question._id" :question="question"
            @judge="handleJudgeQuestion" class="question-card-item" />

          <el-empty v-if="groupQuestions.length === 0" description="暂无问题" :image-size="60" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTeacherStore } from '@/stores/useTeacherStore'
import { storeToRefs } from 'pinia'
import QuestionCard from './QuestionCard.vue'

const props = defineProps({
  group: {
    type: Object,
    required: true
  }
})

const store = useTeacherStore()
// 使用storeToRefs保持响应式
const { usersByGroup, questionsByGroup } = storeToRefs(store)

// 计算组内用户
const groupUsers = computed(() => {
  return usersByGroup.value[props.group.name] || []
})

// 计算组总分
const groupScore = computed(() => {
  if (groupUsers.value.length === 0) return 0
  return groupUsers.value.reduce((total, user) => total + user.score, 0)
})

// 计算组内问题
const groupQuestions = computed(() => {
  return questionsByGroup.value[props.group.name] || []
})

// 处理问题评判
const handleJudgeQuestion = (questionId, status, scoreAdjustment) => {
  store.judgeQuestion(questionId, status, scoreAdjustment)
}
</script>

<style scoped>
.group-panel {
  box-shadow: rgba(172, 56, 56, 0.24) 0px 3px 8px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  height: 80vh !important;
}
.section-wrapper {
  display: flex;
  margin-bottom: 16px;
  height: 100%;
}

.section-title {
  writing-mode: vertical-lr;
  text-orientation: upright;
  margin: 0 12px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  border-radius: 2px;
  
  /* 关键修改点 */
  display: flex;
  justify-content: center;       /* 主轴居中（垂直方向） */
  align-items: center;           /* 交叉轴居中（水平方向） */
  
  /* 文字样式优化 */
  font-family: system-ui;
  letter-spacing: 2px;
  background: #f8f9fa;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.section-title h3 {
  margin: 0;                     /* 清除默认边距 */
  padding: 8px 4px;              /* 增加文字呼吸空间 */
  line-height: 1.2;              /* 优化竖排行高 */
  text-shadow: 0 1px 1px rgba(0,0,0,0.1);
}

.group-header {
  display: flex;
  color : #271c19;
  flex-direction: row;
  background-color: #9656a1;
  /* padding: 8px 12px; */
  border-radius: 8px 8px 0 0;
  border-bottom: 1px solid #ebeef5;
  height: 60px !important;
}

.group-content {
  /* display: flex; */
  /* height: 300px !important; */
  height: 100%;
  /* flex-direction: row; */
  /* background-color: #1800119c; */
  /* padding: 8px 12px; */
  /* border-radius: 8px 8px 0 0; */
}

.group-title {
  color: #180011;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  font-size: 16px;
  /* margin-bottom: 8px; */
}

.group-score {
  font-weight: bold;
  color: #ff4d4f;
}

.users-container {
  /* margin-top: 4px; */
  display: flex;
  align-items: center;
}

.users-list, .questions-list {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: nowrap;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 0;
  /* background-color: #e6f7ff; */
  min-width: 100%;
}

.users-list::-webkit-scrollbar {
  height: 4px;
}

.user-card {
  display: flex;
  align-items: center;
  background-color: white;
  border-radius: 4px;
  padding: 4px 8px;
  /* min-width: 120px; */
  font-size: 20px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.user-avatar {
  margin-right: 6px;
  background: #e6f7ff;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  /* font-size: 12px; */
}

.user-info {
  flex: 1;
}

.user-name {
  /* font-size: 12px; */
  white-space: nowrap;
}

.user-score {
  font-weight: bold;
  color: #ff4d4f;
  margin-left: 6px;
  /* font-size: 12px; */
}



/* 滚动条美化 */
.users-list::-webkit-scrollbar-track,
.questions-list::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.users-list::-webkit-scrollbar-thumb,
.questions-list::-webkit-scrollbar-thumb {
  background: #ddd;
  border-radius: 3px;
}

.users-list::-webkit-scrollbar-thumb:hover,
.questions-list::-webkit-scrollbar-thumb:hover {
  background: #ccc;
}

.questions-list::-webkit-scrollbar {
  height: 6px;
}
</style> 