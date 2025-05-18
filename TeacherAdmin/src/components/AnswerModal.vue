<template>
  <el-dialog
    v-model="show"
    :title="title"
    width="50%"
    center
    :before-close="handleClose"
    class="answer-modal"
  >
    <div class="answer-content" v-html="content"></div>
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="handleClose">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue'
import { useTeacherStore } from '@/stores/useTeacherStore'

// 获取store
const store = useTeacherStore()

// 组件属性
const props = defineProps({
  // 使用store中的状态，不需要额外的props
})

// 组件事件
const emit = defineEmits(['close'])

// 计算属性，从store获取状态
const show = computed({
  get: () => store.showAnswerModal,
  set: (value) => {
    if (!value) {
      handleClose()
    }
  }
})

const title = computed(() => `问题答案: ${store.answerTitle}`)
const content = computed(() => store.answerContent)

// 关闭对话框
const handleClose = () => {
  store.closeQuestionAnswer()
}
</script>

<style scoped>
.answer-content {
  max-height: 70vh;
  overflow-y: auto;
  padding: 10px;
}

.answer-content :deep(strong) {
  color: #409eff;
}

.answer-content :deep(u) {
  text-decoration: underline;
  font-weight: bold;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  width: 100%;
}
</style> 