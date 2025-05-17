<template>
  <div class="group-panel">
    <div class="group-header">
      <span>{{ group.displayName }}</span>
      <span class="group-score">总分: {{ groupScore }}</span>
    </div>
    
    <div class="group-content">
      <!-- 组内用户分数展示 -->
      <div class="users-list">
        <div v-for="user in groupUsers" :key="user.id" class="user-card">
          <div class="user-avatar">{{ user.avatar }}</div>
          <div class="user-info">
            <span class="user-name">{{ user.name }}</span>
          </div>
          <div class="user-score">{{ user.score }}分</div>
        </div>
        
        <el-empty v-if="groupUsers.length === 0" description="暂无学生" />
      </div>
      
      <!-- 问题卡片展示 -->
      <div class="questions-list">
        <h3 class="section-title">问题列表</h3>
        
        <question-card 
          v-for="question in groupQuestions" 
          :key="question._id" 
          :question="question"
          @judge="handleJudgeQuestion"
        />
        
        <el-empty v-if="groupQuestions.length === 0" description="暂无问题" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTeacherStore } from '@/stores/useTeacherStore'
import QuestionCard from './QuestionCard.vue'

const props = defineProps({
  group: {
    type: Object,
    required: true
  }
})

const store = useTeacherStore()
const { usersByGroup, questionsByGroup } = store

// 计算组内用户
const groupUsers = computed(() => {
  return usersByGroup[props.group.name] || []
})

// 计算组总分
const groupScore = computed(() => {
  if (groupUsers.value.length === 0) return 0
  return groupUsers.value.reduce((total, user) => total + user.score, 0)
})

// 计算组内问题
const groupQuestions = computed(() => {
  return questionsByGroup[props.group.name] || []
})

// 处理问题评判
const handleJudgeQuestion = (questionId, status, scoreAdjustment) => {
  store.judgeQuestion(questionId, status, scoreAdjustment)
}
</script>

<style scoped>
.section-title {
  margin: 16px 0 12px;
  font-size: 16px;
  border-bottom: 1px solid #ebeef5;
  padding-bottom: 8px;
}

.group-score {
  font-weight: bold;
  color: #ff4d4f;
}

.users-list, .questions-list {
  margin-bottom: 16px;
}
</style> 