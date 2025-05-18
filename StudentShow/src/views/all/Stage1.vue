<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <!-- 第一节：什么是信息编码 -->
    <div class="section">
      <div class="fullpage-section">
        <h1 class="stage-title">第一阶段：什么是信息编码？</h1>
        <div class="stage-content">
          <p>信息编码是将信息从一种形式转换为另一种形式的过程，使其能够被传输、存储或处理。</p>
          <p>在信息技术中，编码通常是指将人类可理解的信息转换为计算机可处理的二进制形式。</p>
          
          <el-divider content-position="center">信息编码的分类</el-divider>
          
          <div class="encoding-types">
            <el-card class="encoding-card">
              <template #header>
                <div class="card-header">
                  <span>声音编码</span>
                  <el-tag size="small">Audio</el-tag>
                </div>
              </template>
              <div class="card-content">
                将声音波形转换为数字信号，例如MP3、WAV、AAC等格式
              </div>
            </el-card>
            
            <el-card class="encoding-card">
              <template #header>
                <div class="card-header">
                  <span>视频编码</span>
                  <el-tag size="small" type="success">Video</el-tag>
                </div>
              </template>
              <div class="card-content">
                将动态图像和声音转换为数字信号，例如H.264、H.265、VP9等格式
              </div>
            </el-card>
            
            <el-card class="encoding-card">
              <template #header>
                <div class="card-header">
                  <span>图像编码</span>
                  <el-tag size="small" type="warning">Image</el-tag>
                </div>
              </template>
              <div class="card-content">
                将静态图像转换为数字信号，例如JPEG、PNG、WebP等格式
              </div>
            </el-card>
            
            <el-card class="encoding-card">
              <template #header>
                <div class="card-header">
                  <span>文字编码</span>
                  <el-tag size="small" type="danger">Text</el-tag>
                </div>
              </template>
              <div class="card-content">
                将文字字符转换为数字信号，例如ASCII、Unicode、UTF-8等编码
              </div>
            </el-card>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 第二节：为什么需要信息编码 -->
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">为什么需要信息编码？</h2>
        <div class="stage-content">
          <p>信息编码的主要目的是：</p>
          <ul class="purpose-list">
            <li>
              <strong>传输</strong>：将信息转换为更适合在通信渠道中传输的形式
            </li>
            <li>
              <strong>存储</strong>：优化信息的存储空间和格式，提高存储效率
            </li>
            <li>
              <strong>处理</strong>：使计算机能够理解和处理各种类型的信息
            </li>
            <li>
              <strong>安全</strong>：通过特定的编码方式保护信息安全，如加密编码
            </li>
            <li>
              <strong>压缩</strong>：减少信息占用的空间，提高传输和存储效率
            </li>
          </ul>
          
          <el-divider content-position="center">信息编码的过程</el-divider>
          
          <div class="process-diagram">
            <div class="process-step">
              <div class="step-icon">1</div>
              <div class="step-desc">原始信息</div>
            </div>
            <div class="process-arrow">→</div>
            <div class="process-step">
              <div class="step-icon">2</div>
              <div class="step-desc">采样/量化</div>
            </div>
            <div class="process-arrow">→</div>
            <div class="process-step">
              <div class="step-icon">3</div>
              <div class="step-desc">编码</div>
            </div>
            <div class="process-arrow">→</div>
            <div class="process-step">
              <div class="step-icon">4</div>
              <div class="step-desc">数字信号</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 第三节：信息编码的应用场景 -->
    <div class="section">
      <div class="fullpage-section">
        <h2 class="stage-title">信息编码的应用场景</h2>
        <div class="stage-content">
          <div class="applications">
            <div class="application-item">
              <div class="app-icon">📱</div>
              <div class="app-title">多媒体通信</div>
              <div class="app-desc">音频、视频通话，流媒体播放，多媒体消息</div>
            </div>
            
            <div class="application-item">
              <div class="app-icon">💾</div>
              <div class="app-title">数据存储</div>
              <div class="app-desc">图片、音乐、视频、文档的数字化存储</div>
            </div>
            
            <div class="application-item">
              <div class="app-icon">🔒</div>
              <div class="app-title">信息安全</div>
              <div class="app-desc">加密通信，数字签名，身份验证</div>
            </div>
            
            <div class="application-item">
              <div class="app-icon">🌐</div>
              <div class="app-title">互联网</div>
              <div class="app-desc">网页内容，API通信，邮件传输</div>
            </div>
            
            <div class="application-item">
              <div class="app-icon">🎮</div>
              <div class="app-title">游戏和娱乐</div>
              <div class="app-desc">游戏图像和音效，VR/AR内容</div>
            </div>
            
            <div class="application-item">
              <div class="app-icon">🏥</div>
              <div class="app-title">医疗</div>
              <div class="app-desc">医学图像（CT、MRI），电子病历</div>
            </div>
          </div>
          
          <p class="summary-text">
            通过学习不同类型的信息编码，我们可以更好地理解数字世界中信息的传输、存储和处理方式，
            为未来的信息技术发展打下坚实的基础。
          </p>
        </div>
      </div>
    </div>
    <!-- 所有用户都可见的抢答按钮 -->
    <buzzer-button 
      v-if="buzzerActive" 
      :disabled="!buzzerActive"
      :buzzer-info="buzzerInfo"
    />
  </stage-template>
  
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { useUserStore } from '@/store/useUserStore'
import { useStageStore } from '@/store/useStageStore'
import StageTemplate from '@/components/StageTemplate.vue'
import BuzzerButton from '@/components/BuzzerButton.vue'

console.log('StudentShow Stage1.vue: 组件初始化')

// 用户信息
const userStore = useUserStore()
const userGroup = computed(() => userStore.userGroup)

// 阶段信息
const stageStore = useStageStore()
const buzzerActive = computed(() => stageStore.buzzerActive)

// 抢答信息
const buzzerInfo = ref({
  title: '信息编码抢答',
  description: '👍加油💪',
  id: 'stage1_buzzer'
})

// 菜单项数据
const menuItems = reactive([
  '信息编码概述', 
  '信息编码的目的', 
  '信息编码的应用'
])

// 页面锚点
const anchors = reactive(['intro', 'purpose', 'applications'])

// 处理章节切换事件
const handleSectionChange = (index) => {
  console.log('StudentShow Stage1.vue: 章节已切换到', index)
}

onMounted(() => {
  console.log('StudentShow Stage1.vue: 组件已挂载，添加了独立的抢答按钮')
})
</script>

<style scoped>
/* 编码类型样式 */
.encoding-types {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin: 20px 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-content {
  font-size: 14px;
  color: #606266;
}

/* 目的列表样式 */
.purpose-list {
  padding-left: 20px;
}

.purpose-list li {
  margin-bottom: 10px;
}

/* 流程图样式 */
.process-diagram {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 30px 0;
}

.process-step {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.step-icon {
  width: 40px;
  height: 40px;
  background-color: #409eff;
  color: white;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
  margin-bottom: 8px;
}

.process-arrow {
  margin: 0 15px;
  font-size: 24px;
  color: #909399;
}

/* 应用场景样式 */
.applications {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin: 20px 0;
}

.application-item {
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 8px;
  text-align: center;
}

.app-icon {
  font-size: 36px;
  margin-bottom: 10px;
}

.app-title {
  font-weight: bold;
  margin-bottom: 5px;
  color: #303133;
}

.app-desc {
  font-size: 14px;
  color: #606266;
}

.summary-text {
  margin-top: 30px;
  text-align: center;
  font-style: italic;
  color: #606266;
}
</style> 