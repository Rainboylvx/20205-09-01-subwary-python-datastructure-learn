<template>
  <div class="teacher-control">
    <div class="current-info">
      <h1 class="title"></h1>
      <el-tag type="info" size="large">当前阶段: {{ store.currentStage }}</el-tag>
    </div>
    <div class="btn-group">
      <el-button type="primary" :disabled="store.currentStage === 1 || store.loading" @click="handleSetStage(1)">
        进入阶段一
      </el-button>
      <el-button type="danger" :disabled="store.loading" @click="handleActivateBuzzer" :style="{backgroundColor: store.buzzerState.active ?  '#F56C6C' :'#ccc' }">
        抢答1
        {{ store.buzzerState.active ? '开' : '关' }}
      </el-button>

      <el-button type="primary" :disabled="store.currentStage === 2 || store.loading" @click="handleSetStage(2)">
        进入阶段二
      </el-button>

      <el-button type="primary" :disabled="store.currentStage === 3 || store.loading" @click="handleSetStage(3)">
        进入阶段三
      </el-button>

      <el-button type="primary" :disabled="store.currentStage === 4 || store.loading" @click="handleSetStage(4)">
        进入阶段四
      </el-button>

      <!-- <el-button type="primary" :disabled="store.currentStage === 5 || store.loading" @click="handleSetStage(5)">
        进入阶段五
      </el-button> -->

      
      <a :href="baseUrl + 'stage5/index.html'" target="_blank" style="display: inline-block;color: #fff;text-decoration: none;padding: 0 10px;background-color: #5e665b;border-radius: 4px;margin-left: 10px;">
        打开阶段五
      </a>

      <a :href="baseUrl + 'score-info/index.html'" target="_blank" style="display: inline-block;color: #fff;text-decoration: none;padding: 0 10px;background-color: #5e665b;border-radius: 4px;margin-left: 10px;">
        得分信息统计
      </a>

        <el-button style="margin-left: 100px;" type="warning" :disabled="store.loading" @click="handleAddScoreToAll">
          全体加2分
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, watch, ref } from 'vue'
import { useTeacherStore } from '@/stores/useTeacherStore'
import { ElNotification } from 'element-plus'

const store = useTeacherStore()
const baseUrl = import.meta.env.VITE_BASE_URL || '/'

// 监听 currentStage 的变化
watch(() => store.currentStage, (newStage, oldStage) => {
  console.log('TeacherControl.vue - currentStage 发生变化:', oldStage, '->', newStage)
}, { immediate: true })

onMounted(() => {
  console.log('TeacherControl.vue - 组件挂载时的 currentStage:', store.currentStage)
  store.fetchCurrentStage().then(() => {
    console.log('TeacherControl.vue - fetchCurrentStage 完成后的 currentStage:', store.currentStage)
  })
})

// 激活抢答
const handleActivateBuzzer = () => {
  store.toggleBuzzerActive()
}

// 给所有用户加2分
const handleAddScoreToAll = async () => {
  try {
    console.log('TeacherControl.vue - 开始给所有用户加2分')
    // 调用store中的方法执行加分
    await store.addScoreToAllUsers(2)
    console.log('TeacherControl.vue - 全体加分完成')
  } catch (error) {
    console.error('TeacherControl.vue - 全体加分失败:', error)
    ElNotification({
      title: '全体加分失败',
      message: error.message || '请稍后重试',
      type: 'error'
    })
  }
}

// 设置阶段
const handleSetStage = async (stage) => {
  try {
    console.log('TeacherControl.vue - handleSetStage 调用, 参数:', stage, '当前阶段:', store.currentStage)
    await store.setStage(stage)
    console.log('TeacherControl.vue - setStage 完成后的 currentStage:', store.currentStage)
    
    
    // 刷新当前阶段
    // console.log('TeacherControl.vue - 开始调用 fetchCurrentStage')
    // await store.fetchCurrentStage()
    // console.log('TeacherControl.vue - fetchCurrentStage 完成后的 currentStage:', store.currentStage)
  } catch (error) {
    console.error('TeacherControl.vue - 更新阶段失败:', error)
    ElNotification({
      title: '更新阶段失败',
      message: error.message || '请稍后重试',
      type: 'error'
    })
  }
}
</script>

<style scoped>
.teacher-control {
  display: flex;
  position: fixed;
  z-index:999;
  /* flex-direction: column; */
  flex-direction: row;
  gap: 8px;
  padding: 0;
  /* padding-left: 10px; */
  /* margin-top: 10px; */
}

.title {
  font-size: 20px;
  margin-bottom: 12px;
}

.current-info {
  margin-bottom: 12px;
}
.current-info h1 {
  display: inline-block;
  padding:0;
  margin: 0;
} 
</style> 