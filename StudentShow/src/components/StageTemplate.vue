<template>
  <div class="page-container border border-red-500 w-full bg-gray-100">
    <!-- <full-page ref="fullpage" :options="options" id="fullpage">
    </full-page> -->
    <!-- 内容部分由具体的 Stage 页面提供 -->
    
    <!-- 导航菜单 -->
    <nav-menu 
    :menu-items="menuItems"
    :current-index="currentSection"
    @navigate="navigateToSection"
    />
    
    <div class="flex justify-center px-2" style="padding: 30px;">
      <div class="content-wrapper max-w-screen-lg  my-2 flex flex-col gap-4">
        <slot></slot>
      </div>
    </div>

    <!-- 抢答按钮 (仅对特定组显示) -->
    <buzzer-button 
      v-if="buzzerActive && showBuzzer" 
      :disabled="!buzzerActive"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { useUserStore } from '@/store/useUserStore'
import { useStageStore } from '@/store/useStageStore'
import BuzzerButton from '@/components/BuzzerButton.vue'
import NavMenu from '@/components/NavMenu.vue'
import { createFullpageConfig } from '@/utils/fullpageConfig'


console.log('StudentShow StageTemplate.vue: 模板组件初始化')

/**
 * 组件属性定义
 * @property {Array} menuItems - 导航菜单项
 * @property {Array} anchors - 页面锚点
 * @property {Boolean} showBuzzer - 是否显示抢答按钮
 * @property {Function} onSectionChange - 节点变化时的回调函数
 */
const props = defineProps({
  menuItems: {
    type: Array,
    required: true
  },
  anchors: {
    type: Array,
    default: () => ['section1', 'section2', 'section3']
  },
  showBuzzer: {
    type: Boolean,
    default: false
  },
  onSectionChange: {
    type: Function,
    default: null
  }
})

// fullpage 引用
// const fullpage = ref(null)

// 当前节点索引
const currentSection = ref(0)

/**
 * 导航到指定的章节
 * @param {number} index - 章节索引
 */
const navigateToSection = (index) => {
  // console.log('StudentShow StageTemplate.vue: 导航到章节', index)
  // if (fullpage.value) {
  //   fullpage.value.api.moveTo(index + 1)
  //   currentSection.value = index
    
  //   // 如果提供了回调函数，则调用它
  //   if (typeof props.onSectionChange === 'function') {
  //     props.onSectionChange(index)
  //   }
  // }
}

// 创建当前节点索引更新的回调函数
const updateCurrentSection = (index) => {
  console.log('StudentShow StageTemplate.vue: 更新当前节点索引', index)
  currentSection.value = index
  
  // 如果提供了回调函数，则调用它
  if (typeof props.onSectionChange === 'function') {
    props.onSectionChange(index)
  }
}

// 使用共享的 fullpage 配置
const options = createFullpageConfig(
  updateCurrentSection,
  props.anchors
)

const userStore = useUserStore()
const stageStore = useStageStore()

// 用户组
const userGroup = computed(() => userStore.userGroup)

// 抢答是否激活
const buzzerActive = computed(() => stageStore.buzzerActive)

onMounted(() => {
  console.log('StudentShow StageTemplate.vue: 模板组件已挂载，初始章节:', currentSection.value)
})
</script>

<style scoped>
.page-container {
  position: relative;
  /* height: 100vh; */
  width: 100%;
  /* max-width: 1200px; */
  overflow-y: auto;
}

/* 全屏节点样式 */
:deep(.fullpage-section) {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  box-sizing: border-box;
}

/* 标题样式 */
:deep(.stage-title) {
  font-size: 28px;
  color: #409eff;
  margin-bottom: 20px;
  text-align: center;
}

/* 内容样式 */
:deep(.stage-content) {
  font-size: 16px;
  line-height: 1.6;
  color: #303133;
}
</style> 