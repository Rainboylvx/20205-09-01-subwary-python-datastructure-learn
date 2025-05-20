<template>
  <!-- 组分数导航 -->
  <!-- <GroupScoreNav v-if="userStore.isLoggedIn" /> -->
  
  <!-- 路由视图容器，使用过渡效果 -->
  <router-view v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<script setup>
import { onMounted, onBeforeMount, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/useUserStore'
import { useStageStore } from '@/store/useStageStore'
import { socket } from '@/plugins/socket'
import GroupScoreNav from '@/components/GroupScoreNav.vue'

// 配置fullPage.js，移除水印
// 如果使用了vue-fullpage.js，需要在入口文件中设置许可信息
import fullpage from 'vue-fullpage.js'
if (fullpage.hasOwnProperty('default')) {
  // 设置GPL许可证信息
  fullpage.default.setLicenseKey('GPL-LICENSE');
  // 为开源项目设置扩展信息
  fullpage.default.setOption('credits', {
    enabled: false,
    label: 'Made with fullPage.js',
    position: 'right'
  });
}

console.log('StudentShow App.vue: 组件初始化开始')

// 获取路由实例
const router = useRouter()
// 获取用户状态管理
const userStore = useUserStore()
// 获取阶段状态管理
const stageStore = useStageStore()

onBeforeMount(() => {
  console.log('StudentShow App.vue: 组件挂载前准备')
})

/**
 * 根据当前阶段和用户组导航到相应页面
 * @param {number} stage - 当前教学阶段
 * @param {string} group - 用户所属组
 */
const navigateBasedOnStageAndGroup = (stage, group) => {
  if (stage === 1 || stage === 5) {
    // 阶段一和阶段五所有组共享
    console.log('StudentShow App.vue: 导航到公共阶段页面:', `/all/stage${stage}`)
    router.push({ path: `/all/stage${stage}` })
  } else if (group === 'audio') {
    // 声音组
    console.log('StudentShow App.vue: 导航到声音组阶段页面:', `/audio/stage${stage}`)
    router.push({ path: `/audio/stage${stage}` })
  } else if (group === 'video') {
    // 视频组
    console.log('StudentShow App.vue: 导航到视频组阶段页面:', `/video/stage${stage}`)
    router.push({ path: `/video/stage${stage}` })
  } else if (group === 'image') {
    // 图像组
    console.log('StudentShow App.vue: 导航到图像组阶段页面:', `/image/stage${stage}`)
    router.push({ path: `/image/stage${stage}` })
  } else if (group === 'text') {
    // 文本组
    console.log('StudentShow App.vue: 导航到文本组阶段页面:', `/text/stage${stage}`)
    router.push({ path: `/text/stage${stage}` })
  } else {
    // 默认回到登录页
    console.log('StudentShow App.vue: 无匹配路由，返回登录页')
    router.push('/')
  }
}

// 监听阶段变化
watch(() => stageStore.currentStage, (newStage) => {
  console.log('StudentShow App.vue: 阶段变化为:', newStage)
  const group = userStore.userGroup
  navigateBasedOnStageAndGroup(newStage, group)
}, { immediate: false })


/**
 * 组件挂载后执行
 * 尝试恢复用户会话并导航到正确的页面
 */
onMounted(async () => {
  console.log('StudentShow App.vue: 组件已挂载，开始恢复用户会话')
  
  // 尝试恢复用户状态（使用本地存储的token获取用户信息）
  const isLoggedIn = await userStore.fetchCurrentUser()
  console.log('StudentShow App.vue: 用户登录状态:', isLoggedIn)
  
  if (isLoggedIn) {
    console.log('StudentShow App.vue: 用户已登录，初始化Socket监听器')
    // 用户已登录，初始化Socket监听器
    stageStore.initSocketListeners()
    
    // 初始化用户状态管理中的Socket监听器
    userStore.initSocketListeners()
    
    // 获取所有用户信息
    await userStore.fetchAllUsers()
    
    console.log('StudentShow App.vue: 获取当前教学阶段')
    // 获取当前教学阶段
    await stageStore.fetchCurrentStage()
    
    // 根据阶段和用户组重定向到正确的页面
    const stage = stageStore.currentStage
    const group = userStore.userGroup
    
    console.log('StudentShow App.vue: 当前阶段:', stage, '用户组:', group)
    navigateBasedOnStageAndGroup(stage, group)
  } else {
    console.log('StudentShow App.vue: 用户未登录，保持在登录页面')
  }
  // 如果未登录，保持在登录页面
})
</script>

<style>
/* 路由过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease; /* 淡入淡出效果 */
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0; /* 初始和结束状态为透明 */
}

/* 隐藏fullPage水印 */
.fp-watermark {
  display: none !important;
}
</style> 