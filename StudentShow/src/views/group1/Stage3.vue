<template>
  <div class="group-stage-redirect">
    <div class="redirect-card">
      <h2>小组1 - 阶段三</h2>
      <p>阶段三是所有小组共同参与的，正在为您跳转到公共页面...</p>
      <el-button type="primary" @click="redirectToCommon">
        立即跳转到阶段三
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const redirectToCommon = () => {
  router.push('/all/stage3')
}

onMounted(() => {
  setTimeout(() => {
    redirectToCommon()
  }, 3000)
})
</script>

<style scoped>
.group-stage-redirect {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f5f7fa;
}

.redirect-card {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 400px;
}

.redirect-card h2 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.redirect-card p {
  color: #7f8c8d;
  margin-bottom: 20px;
  line-height: 1.6;
}
</style>
