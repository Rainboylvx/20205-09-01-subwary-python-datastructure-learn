<template>
  <stage-template
    :menu-items="menuItems"
    :anchors="anchors"
    :show-buzzer="true"
    :on-section-change="handleSectionChange"
  >
    <div class="section relative">
      <!-- 背景图案装饰 -->
      <div class="absolute inset-0 bg-pattern opacity-5 z-0"></div>
      
      <div class="binary-hero relative z-10">
        <!-- 第一行：左侧标题，右侧核心概念 -->
        <div class="title-container">
          <div class="title-tag">计算机基础</div>
          <h2 class="main-title">二进制世界探秘</h2>
          <div class="title-underline"></div>
        </div>
        
        <div class="core-concept">
          <p>在数字宇宙的核心，所有信息都被简化为最基本的语言：<strong class="highlight-text">二进制</strong></p>
          
          <div class="binary-states">
            <div class="state-item">
              <div class="state-icon on">1</div>
              <div class="state-label">开</div>
            </div>
            <div class="binary-separator"></div>
            <div class="state-item">
              <div class="state-icon off">0</div>
              <div class="state-label">关</div>
            </div>
          </div>
          
          <p class="concept-description">
            这种简单却强大的表示方法，赋予了计算机处理复杂数据的能力。
            从文本到图像，从音频到视频，一切数字世界的奇迹都源于这种二元对立的原始状态。
          </p>
        </div>
        
        <!-- 第二行：左侧视频，右侧功能和应用 -->
        <div class="video-container">
          <div class="video-wrapper">
            <video  autoplay muted loop class="main-video">
              <source src="/Binary computing principles.mp4" type="video/mp4">
              您的浏览器不支持视频标签
            </video>
            <div class="video-border-decoration"></div>
          </div>
          <div class="binary-decoration">
            <span>01001001</span>
            <span>10101010</span>
            <span>11001101</span>
          </div>
        </div>
        
        <div class="features-grid">
          <div class="feature-card speed">
            <div class="feature-icon">⚡</div>
            <h3>极速处理</h3>
            <p>电子信号在0和1之间快速切换，实现高速计算</p>
          </div>
          
          <div class="feature-card reliability">
            <div class="feature-icon">🛡️</div>
            <h3>高度可靠</h3>
            <p>明确的二元状态减少错误，提升系统稳定性</p>
          </div>
          
          <div class="feature-card storage">
            <div class="feature-icon">💾</div>
            <h3>高效存储</h3>
            <p>通过二进制编码实现海量数据的紧凑存储</p>
          </div>
          
          <div class="feature-card universal">
            <div class="feature-icon">🌐</div>
            <h3>通用性强</h3>
            <p>任何信息都能转换为二进制，实现数据互通</p>
          </div>
        </div>
        
        <div class="application-showcase">
          <h3 class="showcase-title">
            <span class="highlight-dot"></span>
            现实应用示例
          </h3>
          
          <div class="showcase-items">
            <div class="showcase-item">
              <div class="showcase-icon">📝</div>
              <div class="showcase-text">
                <strong>文本编码</strong>
                <span>ASCII/UTF-8</span>
              </div>
            </div>
            
            <div class="showcase-item">
              <div class="showcase-icon">🖼️</div>
              <div class="showcase-text">
                <strong>图像存储</strong>
                <span>JPEG/PNG/RGB</span>
              </div>
            </div>
            
            <div class="showcase-item">
              <div class="showcase-icon">🎵</div>
              <div class="showcase-text">
                <strong>音频处理</strong>
                <span>WAV/MP3/PCM</span>
              </div>
            </div>
            
            <div class="showcase-item">
              <div class="showcase-icon">🎬</div>
              <div class="showcase-text">
                <strong>视频压缩</strong>
                <span>MP4/H.264</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="action-container">
          <button class="explore-btn">
            <span class="btn-text">探索更多</span>
            <span class="btn-icon">⬇️</span>
          </button>
        </div>
      </div>
    </div>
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
/* 基础设置 */
.section {
  min-height: auto;
  padding: 2rem 0;
  overflow: hidden;
  background: #f8f9fa;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

.bg-pattern {
  background-image: 
    radial-gradient(#2b2b2b 1px, transparent 1px), 
    radial-gradient(#2b2b2b 1px, transparent 1px);
  background-size: 40px 40px;
  background-position: 0 0, 20px 20px;
}

/* 主分屏布局 */
.binary-hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto auto;
  grid-template-areas: 
    "title-container core-concept"
    "video-container features-grid"
    "video-container app-showcase";
  min-height: 100vh;
  max-width: 1600px;
  margin: 0 auto;
  padding: 0;
  gap: 1.5rem;
}

.binary-hero .title-container {
  grid-area: title-container;
  padding: 2rem;
}

.binary-hero .core-concept {
  grid-area: core-concept;
  padding: 2rem;
}

.binary-hero .video-container {
  grid-area: video-container;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  position: relative;
  grid-row: span 2;
}

.binary-hero .features-grid {
  grid-area: features-grid;
  padding: 2rem;
}

.binary-hero .application-showcase {
  grid-area: app-showcase;
  padding: 2rem;
}

.binary-hero .action-container {
  grid-column: 1 / -1;
  justify-self: center;
  margin-top: 2rem;
}

/* 视频侧样式 */
.video-wrapper {
  width: 100%;
  height: auto;
  max-width: 600px;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.15),
    0 5px 15px rgba(0, 0, 0, 0.08);
  transform: perspective(1500px) rotateY(-5deg);
  transition: transform 0.5s ease;
}

.video-wrapper:hover {
  transform: perspective(1500px) rotateY(0deg);
}

.main-video {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
}

.video-border-decoration {
  position: absolute;
  top: -5px;
  left: -5px;
  right: -5px;
  bottom: -5px;
  border: 2px solid rgba(65, 137, 230, 0.5);
  border-radius: 15px;
  pointer-events: none;
  z-index: 2;
}

.binary-decoration {
  position: absolute;
  bottom: -50px;
  left: 100%;
  transform: translateX(-50%);
  font-family: monospace;
  display: flex;
  gap: 20px;
  opacity: 0.3;
  font-size: 1.2rem;
  color: #0066ff;
  text-shadow: 0 0 5px rgba(0, 102, 255, 0.5);
  animation: floatBinary 10s infinite linear;
}

@keyframes floatBinary {
  0% { opacity: 0.1; transform: translateX(-60%) translateY(0); }
  50% { opacity: 0.3; transform: translateX(-40%) translateY(-10px); }
  100% { opacity: 0.1; transform: translateX(-60%) translateY(0); }
}

/* 内容侧样式 */
.title-container {
  margin-bottom: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.title-tag {
  flex-grow: 0;
  /* width: 200px; */
  display: inline-block;
  background: linear-gradient(45deg, #3b82f6, #2563eb);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 30px;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-bottom: 1rem;
  box-shadow: 0 4px 10px rgba(59, 130, 246, 0.3);
}

.main-title {
  font-size: 3rem;
  font-weight: 800;
  margin: 0.5rem 0;
  background: linear-gradient(45deg, #1e40af, #3b82f6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  line-height: 1.2;
}

.title-underline {
  height: 5px;
  width: 80px;
  background: linear-gradient(90deg, #3b82f6, transparent);
  margin-top: 1rem;
}

/* 核心概念样式 */
.core-concept {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
}

.core-concept p {
  color: #4b5563;
  font-size: 1.1rem;
  line-height: 1.7;
  margin-bottom: 1.2rem;
}

.highlight-text {
  color: #2563eb;
  background: linear-gradient(transparent 70%, rgba(59, 130, 246, 0.2) 70%);
  padding: 0 0.2rem;
  font-weight: 600;
}

.binary-states {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  margin: 2rem 0;
}

.state-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.state-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 700;
  font-family: monospace;
  margin-bottom: 0.5rem;
}

.state-icon.on {
  background: #22c55e;
  color: white;
  box-shadow: 0 0 15px rgba(34, 197, 94, 0.5);
}

.state-icon.off {
  background: #ef4444;
  color: white;
  box-shadow: 0 0 15px rgba(239, 68, 68, 0.5);
}

.state-label {
  font-size: 1rem;
  font-weight: 600;
  color: #4b5563;
}

.binary-separator {
  width: 40px;
  height: 2px;
  background: #d1d5db;
}

.concept-description {
  text-align: center;
  font-style: italic;
}

/* 特性卡片网格 */
.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

.feature-card {
  background: white;
  padding: 1.2rem;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 1.8rem;
  margin-bottom: 0.8rem;
}

.feature-card h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.feature-card p {
  font-size: 0.9rem;
  color: #6b7280;
  line-height: 1.5;
}

.feature-card.speed:hover {
  background: linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9)), 
              linear-gradient(45deg, #f59e0b, #fbbf24);
}

.feature-card.reliability:hover {
  background: linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9)),
              linear-gradient(45deg, #0ea5e9, #38bdf8);
}

.feature-card.storage:hover {
  background: linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9)),
              linear-gradient(45deg, #10b981, #34d399);
}

.feature-card.universal:hover {
  background: linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9)),
              linear-gradient(45deg, #8b5cf6, #a78bfa);
}

/* 应用展示 */
.application-showcase {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
}

.showcase-title {
  display: flex;
  align-items: center;
  font-size: 1.3rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1.5rem;
}

.highlight-dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #3b82f6;
  margin-right: 0.7rem;
}

.showcase-items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.showcase-item {
  display: flex;
  align-items: center;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 0.8rem 1rem;
  transition: all 0.3s ease;
}

.showcase-item:hover {
  border-color: #3b82f6;
  background: #f0f7ff;
  transform: translateY(-2px);
}

.showcase-icon {
  font-size: 1.5rem;
  margin-right: 1rem;
}

.showcase-text {
  display: flex;
  flex-direction: column;
}

.showcase-text strong {
  font-size: 0.95rem;
  color: #1f2937;
}

.showcase-text span {
  font-size: 0.8rem;
  color: #6b7280;
  font-family: monospace;
  margin-top: 0.2rem;
}

/* 行动按钮 */
.action-container {
  display: flex;
  justify-content: center;
}

.explore-btn {
  display: flex;
  align-items: center;
  background: linear-gradient(45deg, #3b82f6, #2563eb);
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.explore-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 15px rgba(59, 130, 246, 0.4);
}

.btn-text {
  margin-right: 0.5rem;
}

.btn-icon {
  font-size: 1.1rem;
  transition: transform 0.3s ease;
}

.explore-btn:hover .btn-icon {
  transform: translateX(4px);
}

/* 响应式调整 */
@media (max-width: 1200px) {
  .binary-hero {
    grid-template-columns: 1fr;
    grid-template-areas: 
      "title-container"
      "core-concept"
      "video-container"
      "features-grid"
      "app-showcase";
    padding: 2rem;
  }
  
  .binary-hero .video-container {
    grid-row: auto;
  }
}

@media (max-width: 640px) {
  .features-grid,
  .showcase-items {
    grid-template-columns: 1fr;
  }
  
  .binary-states {
    flex-direction: column;
    gap: 1rem;
  }
  
  .binary-separator {
    width: 2px;
    height: 40px;
  }
  
  .main-title {
    font-size: 2rem;
  }
}

/* 应用场景卡片样式 */
.applications {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.application-item {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  border: 1px solid #f0f0f0;
}

.application-item:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 20px rgba(0, 0, 0, 0.12);
  border-color: rgba(59, 130, 246, 0.3);
}

.application-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: linear-gradient(90deg, #3b82f6, #60a5fa);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.application-item:hover::before {
  opacity: 1;
}

.app-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  background: #f0f7ff;
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  box-shadow: 0 5px 15px rgba(59, 130, 246, 0.2);
  transition: all 0.3s ease;
}

.application-item:hover .app-icon {
  transform: scale(1.1);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
}

.app-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.75rem;
}

.app-desc {
  color: #6b7280;
  font-size: 0.95rem;
  line-height: 1.5;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .applications {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .applications {
    grid-template-columns: 1fr;
  }
}

/* 编码过程流程图样式 */
.process-diagram {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 3rem auto;
  flex-wrap: nowrap;
  max-width: 90%;
}

.process-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  transition: transform 0.3s ease;
}

.process-step:hover {
  transform: translateY(-5px);
}

.step-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #60a5fa);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  box-shadow: 0 5px 15px rgba(59, 130, 246, 0.3);
  position: relative;
  z-index: 2;
  transition: all 0.3s ease;
}

.process-step:hover .step-icon {
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.5);
  transform: scale(1.1);
}

.step-desc {
  font-size: 1rem;
  font-weight: 600;
  color: #4b5563;
  text-align: center;
}

.process-arrow {
  margin: 0 1.5rem;
  color: #9ca3af;
  font-size: 1.5rem;
  position: relative;
  top: -15px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .process-diagram {
    overflow-x: auto;
    padding: 1rem 0;
    justify-content: flex-start;
    max-width: 100%;
  }
  
  .process-arrow {
    margin: 0 1rem;
  }
  
  .step-icon {
    width: 50px;
    height: 50px;
    font-size: 1.25rem;
  }
}

@media (max-width: 480px) {
  .process-arrow {
    margin: 0 0.5rem;
  }
}
</style> 