<template>
  <div class="question-card">
    <div class="question-header">
      <div class="question-title">{{ question.title }}</div>

    </div>

    <div class="question-content">
      

      <div v-if="question.answeredBy" class="answer-info">
        <div class="user-avatar">
          <el-avatar :size="32">{{ question.answeredBy.avatar || question.answeredBy.name.substring(0, 1) }}</el-avatar>
        </div>
        <div class="user-info">
          <span class="user-name">{{ question.answeredBy.name }}</span>
          <span class="user-group">{{ groupDisplayName }}</span>
        </div>
        <div class="question-header-right">
        <div>
          <el-button type="primary" @click="handleBroadcast" class="text-lg">探究结果</el-button>
        </div>
        <div class="question-status" :class="{
          'status-pending': question.status === 'pending',
          'status-completed': question.status === 'completed',
          'status-rejected': question.status === 'rejected'
        }">
          {{ statusText }}
        </div>
      </div>
      </div>
      
      <div style="padding-top:10px;">
        <div v-html="question.answer" class="question-answer"></div>
      </div>
    </div>

    <div class="question-actions" v-if="question.status === 'pending'">
      <div class="score-info">
        <span class="base-score">基础:{{ question.baseScore || 10 }}</span>
        <div class="score-adjustment">
          <span>调整:</span>
          <el-input-number v-model="scoreAdjustment" :min="-5" :max="5" size="small" :step="1"
            :controls-position="'right'" style="width: 80px" />
        </div>
        <span class="total-score">总分:{{ (question.baseScore || 10) + scoreAdjustment }}</span>
      </div>

      <div class="action-buttons">
        <el-button type="success" size="small" @click="handleJudge('completed')">
          接受
        </el-button>
        <el-button type="danger" size="small" @click="handleJudge('rejected')">
          打回
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { socket } from '@/plugins/socket'
import { questionApi } from '@/api'
import { ElMessage } from 'element-plus'

const props = defineProps({
  question: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['judge'])

// 分数调整值
const scoreAdjustment = ref(0)

// 问题状态文本
const statusText = computed(() => {
  const statusMap = {
    'pending': '待审核',
    'active': '进行中',
    'completed': '已通过',
    'rejected': '已拒绝'
  }
  return statusMap[props.question.status] || '未知'
})

// 获取组名的显示文本
const groupDisplayName = computed(() => {
  const groupMap = {
    'audio': '声音组',
    'video': '视频组',
    'image': '图像组',
    'text': '文字组'
  }
  return groupMap[props.question.group] || props.question.group
})

// 处理评判问题
const handleJudge = async (status) => {

  await questionApi.judgeQuestion(props.question._id, { status, scoreAdjustment: scoreAdjustment.value })
  // emit('judge', props.question._id, status, scoreAdjustment.value)
}

// 处理广播显示答案
const handleBroadcast = () => {
  if (socket.value) {
    socket.value.emit('question:show-answer', {
      questionId: props.question._id,
      group: props.question.group
    })
    ElMessage({
      message: '已发送显示答案请求',
      type: 'success'
    })
  } else {
    ElMessage({
      message: 'Socket连接未就绪',
      type: 'error'
    })
  }
}
</script>

<style>
@import url("./questionCard.scss");
.question-card {
  border: 1px solid #ebeef5;
  border-radius: 8px;
  padding: 10px;
  background-color: #ffffff;
  box-shadow: 0 2px 8px 0 rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
  height: 100%;
  display: flex;
  flex-direction: column;
  margin: 0;
  flex-shrink: 1;
  flex-grow: 1;
  max-width: 800px;
  background-color: #f6efef;
}

.question-card:hover {
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.question-header {
  display: flex;
  flex-direction: column;
  /* justify-content: space-between; */
  align-items: center;
  margin-bottom: 6px;
}

.question-header-right {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
}

.question-title {
  font-weight: bold;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 200px;
}
.question-card-item {
  /* flex: 0 0 200px; */
  width: 300px;
  min-width: 350px;
  max-height: 530px;
  min-height: 180px;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 3px 8px;
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.question-status {
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
}

.status-pending {
  background-color: #e6a23c;
  color: white;
}

.status-completed {
  background-color: #67c23a;
  color: white;
}

.status-rejected {
  background-color: #f56c6c;
  color: white;
}

.question-content {
  flex: 1;
}

.question-desc {
  margin-bottom: 8px;
  color: #606266;
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.answer-info {
  display: flex;
  align-items: center;
  padding-top: 6px;
  border-top: 1px dashed #ebeef5;
}



.user-avatar {
  margin-right: 8px;
}

.user-info {
  display: flex;
  flex-direction: column;
  overflow: hidden;

}

.user-name {
  font-weight: bold;
  margin-bottom: 0;
  font-size: 20px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-group {
  font-size: 11px;
  color: #909399;
}

.question-actions {
  display: flex;
  flex-direction: column;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #ebeef5;
  gap: 8px;
}

.score-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
}

.base-score,
.total-score {
  color: #409eff;
  font-weight: bold;
}

.total-score {
  color: #f56c6c;
}

.score-adjustment {
  display: flex;
  align-items: center;
  gap: 4px;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
}
</style>