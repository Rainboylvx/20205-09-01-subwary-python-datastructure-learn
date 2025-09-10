<template>
  <div class="stage0-container">
    <!-- 标题区域 -->
    <div class="stage-header">
      <h1 class="stage-title">准备阶段：智慧交通路线探究</h1>
      <p class="stage-description">
        欢迎来到智慧城市导航系统的数据建设之旅！让我们从基础概念开始探索。
      </p>
    </div>

    <!-- 问题展示区域 -->
    <div class="question-section">
      <div class="question-card">
        <div class="question-header">
          <h3>🚇 探究问题一</h3>
          <div class="question-status">
            <el-tag 
              :type="isCompleted ? 'success' : 'primary'"
              size="small"
            >
              {{ isCompleted ? '已完成' : '当前题目' }}
            </el-tag>
          </div>
        </div>
        
        <div class="question-content">
          <div class="question-text">
            <h4>智慧交通路线的最小组建单元是什么？如何转变为导航中的数据？</h4>
            <p class="question-description">
              请观察下方的地铁路线图和演示视频，思考地铁系统中最基本的组成单元是什么，
              以及这些单元如何在计算机中以数据的形式存储和表示。
            </p>
          </div>
          
          <!-- 图片和视频展示区域 -->
          <div class="media-section">
            <!-- 图片展示区域 -->
            <div class="image-section">
              <div class="image-container">
              <img 
                src="/stage0.png" 
                alt="地铁路线图" 
                class="question-image clickable-image"
                @error="handleImageError"
                @click="openImageModal"
                title="点击查看大图"
              />
                <div class="image-caption">
                  长春地铁5号线路线示意图
                </div>
              </div>
            </div>

            <!-- 视频展示区域 -->
            <div class="video-section">
              <div class="video-container">
                <video 
                  controls 
                  class="question-video"
                  @error="handleVideoError"
                  preload="metadata"
                >
                  <source src="/stage0.mp4" type="video/mp4">
                  您的浏览器不支持视频播放功能。
                </video>
                <div class="video-caption">
                  智慧交通系统演示视频
                </div>
              </div>
            </div>
          </div>

          <!-- 思考提示 -->
          <div class="thinking-tips">
            <h4>💡 思考提示：</h4>
            <ul>
              <li>观察地铁路线图，什么是构成整个路线的基本元素？</li>
              <li>每个基本元素都包含哪些信息？</li>
              <li>如何用计算机能理解的方式来描述这些元素？</li>
              <li>这些数据将如何帮助我们实现智能导航？</li>
            </ul>
          </div>

          <!-- 提交按钮 -->
          <div class="submit-section" v-if="!isCompleted">
            <el-button 
              type="primary" 
              size="large"
              @click="submitThinking"
              :loading="submitting"
              class="submit-btn"
            >
              <i class="el-icon-check"></i>
              我已仔细思考，提交答案
            </el-button>
          </div>

          <!-- 完成提示 -->
          <div v-if="isCompleted" class="completion-message">
            <el-result
              icon="success"
              title="思考完成！"
              sub-title="您已成功完成准备阶段的思考，准备进入下一阶段的学习吧！"
            >
          
            </el-result>
          </div>
        </div>
      </div>
    </div>

    <!-- 知识背景区域 -->
    <div class="knowledge-section">
      <h3>📚 背景知识</h3>
      <div class="knowledge-cards">
        <div class="knowledge-card">
          <h4>🏗️ 数据建模</h4>
          <p>数据建模是将现实世界的事物和关系转换为计算机能够理解和处理的数据结构的过程。</p>
        </div>
        
        <div class="knowledge-card">
          <h4>🚇 智慧交通</h4>
          <p>智慧交通系统通过数据分析和智能算法，为乘客提供最优的出行路线和实时交通信息。</p>
        </div>
        
        <div class="knowledge-card">
          <h4>🗺️ 导航系统</h4>
          <p>现代导航系统的核心是将地理信息转换为数字化数据，通过算法计算最优路径。</p>
        </div>
      </div>
    </div>

    <!-- 图片放大模态框 -->
    <div v-if="showImageModal" class="image-modal" @click="closeImageModal">
      <div class="modal-content" @click.stop>
        <button class="modal-close" @click="closeImageModal">×</button>
        <div class="image-viewer">
          <img 
            src="/stage0.png" 
            alt="地铁路线图" 
            class="modal-image"
            :style="{
              transform: `scale(${imageScale}) translate(${imageTranslateX}px, ${imageTranslateY}px)`
            }"
            @wheel="handleImageWheel"
            @mousedown="startDrag"
            @mousemove="handleDrag"
            @mouseup="endDrag"
            @mouseleave="endDrag"
            @dragstart.prevent
          />
        </div>
        <div class="image-controls">
          <button @click="resetImageView" class="control-btn">重置</button>
          <button @click="zoomIn" class="control-btn">放大</button>
          <button @click="zoomOut" class="control-btn">缩小</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/useUserStore'
import { questionApi } from '@/api'

console.log('Stage0.vue: 组件初始化')

const router = useRouter()
const userStore = useUserStore()

// 响应式数据
const submitting = ref(false)
const isCompleted = ref(false)

// 图片模态框相关数据
const showImageModal = ref(false)
const imageScale = ref(1)
const imageTranslateX = ref(0)
const imageTranslateY = ref(0)
const isDragging = ref(false)
const dragStartX = ref(0)
const dragStartY = ref(0)
const lastTranslateX = ref(0)
const lastTranslateY = ref(0)

// 当前题目信息
const currentQuestion = {
  id: 'stage0_preparation',
  title: '准备阶段：智慧交通路线探究',
  description: '探究问题一：智慧交通路线的最小组建单元是什么？如何转变为导航中的数据？',
  group: 'all',
  stage: 0,
  needTeacherCheck: true,
  baseScore: 10,
  answer: '学生已完成准备阶段的思考和观察',
  questionType: 'preparation_thinking'
}

// 方法
const handleImageError = (event) => {
  console.error('图片加载失败:', event)
  ElMessage.warning('图片加载失败，请检查网络连接')
}

const handleVideoError = (event) => {
  console.error('视频加载失败:', event)
  ElMessage.warning('视频加载失败，请检查网络连接')
}

// 图片模态框相关方法
const openImageModal = () => {
  showImageModal.value = true
  resetImageView()
}

const closeImageModal = () => {
  showImageModal.value = false
  resetImageView()
}

const resetImageView = () => {
  imageScale.value = 1
  imageTranslateX.value = 0
  imageTranslateY.value = 0
  isDragging.value = false
}

const handleImageWheel = (event) => {
  event.preventDefault()
  const delta = event.deltaY > 0 ? -0.1 : 0.1
  const newScale = Math.max(0.5, Math.min(5, imageScale.value + delta))
  imageScale.value = newScale
}

const zoomIn = () => {
  imageScale.value = Math.min(5, imageScale.value + 0.2)
}

const zoomOut = () => {
  imageScale.value = Math.max(0.5, imageScale.value - 0.2)
}

const startDrag = (event) => {
  if (imageScale.value <= 1) return
  
  isDragging.value = true
  dragStartX.value = event.clientX
  dragStartY.value = event.clientY
  lastTranslateX.value = imageTranslateX.value
  lastTranslateY.value = imageTranslateY.value
  
  event.preventDefault()
}

const handleDrag = (event) => {
  if (!isDragging.value || imageScale.value <= 1) return
  
  const deltaX = event.clientX - dragStartX.value
  const deltaY = event.clientY - dragStartY.value
  
  imageTranslateX.value = lastTranslateX.value + deltaX / imageScale.value
  imageTranslateY.value = lastTranslateY.value + deltaY / imageScale.value
}

const endDrag = () => {
  isDragging.value = false
}

const submitThinking = async () => {
  if (submitting.value) return
  
  submitting.value = true
  
  try {
    // 使用API模块提交到后台
    console.log('Stage0: 提交准备阶段思考')
    const response = await questionApi.createQuestion({
      ...currentQuestion,
      group: userStore.userGroup || 'all',
      answer: JSON.stringify({
        type: 'preparation_completed',
        timestamp: new Date().toISOString(),
        message: '学生已完成准备阶段的观察和思考',
        stage: 0
      })
    })
    
    console.log('Stage0: 提交响应:', response)
    
    if (response) {
      // 标记为已完成
      isCompleted.value = true
      
      ElMessage.success('思考提交成功！等待老师确认后即可进入下一阶段')
      
      console.log('Stage0: 提交成功')
    } else {
      throw new Error('提交失败')
    }
    
  } catch (error) {
    console.error('Stage0 Submit error:', error)
    
    if (error.response) {
      // 服务器返回了错误响应
      const errorMessage = error.response.data?.message || '服务器错误'
      ElMessage.error(`提交失败：${errorMessage}`)
    } else if (error.request) {
      // 请求发出但没有收到响应
      ElMessage.error('网络错误，请检查网络连接')
    } else {
      // 其他错误
      ElMessage.error('提交失败，请重试')
    }
  } finally {
    submitting.value = false
  }
}

const goToNextStage = () => {
  // 导航到阶段一
  const group = userStore.userGroup
  if (group) {
    router.push({ path: `/group${group}/stage1` })
  } else {
    ElMessage.warning('请先登录')
  }
}

// 键盘事件处理
const handleKeydown = (event) => {
  if (event.key === 'Escape' && showImageModal.value) {
    closeImageModal()
  }
}

// 生命周期钩子
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.stage0-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.stage-header {
  text-align: center;
  margin-bottom: 30px;
}

.stage-title {
  font-size: 28px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.stage-description {
  font-size: 16px;
  color: #7f8c8d;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
}

.question-section {
  margin-bottom: 40px;
}

.question-card {
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 25px;
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #f0f0f0;
}

.question-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 20px;
  font-weight: 600;
}

.question-text h4 {
  color: #1E88E5;
  font-size: 18px;
  margin-bottom: 15px;
  line-height: 1.5;
}

.question-description {
  color: #5a6c7d;
  line-height: 1.7;
  margin-bottom: 25px;
  font-size: 15px;
}

.media-section {
  margin: 30px 0;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  align-items: stretch;
}

.image-section {
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
}

.image-container {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  background: white;
  padding: 15px;
  width: fit-content;
  margin: 0 auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 450px;
}

.question-image {
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  display: block;
  width: auto;
  height: auto;
}

.clickable-image {
  cursor: pointer;
  transition: transform 0.2s ease;
}

.clickable-image:hover {
  transform: scale(1.02);
}

.image-caption {
  margin-top: 10px;
  font-size: 14px;
  color: #666;
  font-style: italic;
}

.video-section {
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
}

.video-container {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  background: white;
  padding: 15px;
  width: fit-content;
  margin: 0 auto;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 450px;
}

.question-video {
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  display: block;
  background: #000;
  width: auto;
  height: auto;
}

.video-caption {
  margin-top: 10px;
  font-size: 14px;
  color: #666;
  font-style: italic;
}

.thinking-tips {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 10px;
  padding: 20px;
  margin: 25px 0;
  border-left: 4px solid #28a745;
}

.thinking-tips h4 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 16px;
}

.thinking-tips ul {
  color: #5a6c7d;
  line-height: 1.8;
  margin: 0;
  padding-left: 20px;
}

.thinking-tips li {
  margin-bottom: 8px;
}

.submit-section {
  text-align: center;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.submit-btn {
  padding: 12px 30px;
  font-size: 16px;
  border-radius: 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.completion-message {
  margin-top: 30px;
  text-align: center;
}

.knowledge-section {
  margin-top: 40px;
}

.knowledge-section h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  text-align: center;
  font-size: 22px;
}

.knowledge-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.knowledge-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.2);
  transition: transform 0.3s ease;
}

.knowledge-card:hover {
  transform: translateY(-5px);
}

.knowledge-card h4 {
  margin: 0 0 10px 0;
  font-size: 16px;
  color: #fff;
}

.knowledge-card p {
  margin: 0;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .stage0-container {
    padding: 15px;
  }
  
  .question-card {
    padding: 20px;
  }
  
  .question-header {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
  
  .knowledge-cards {
    grid-template-columns: 1fr;
  }
  
  .media-section {
    flex-direction: column;
    gap: 30px;
  }
  
  .image-container {
    padding: 10px;
    min-height: 300px;
  }
  
  .video-container {
    padding: 10px;
    min-height: 300px;
  }
  
  .question-video {
    max-height: 250px;
  }
  
  .submit-btn {
    width: 100%;
    max-width: 300px;
  }
}

/* 图片模态框样式 */
.image-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(5px);
}

.modal-content {
  position: relative;
  max-width: 95vw;
  max-height: 95vh;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  z-index: 10001;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.modal-close:hover {
  background: rgba(0, 0, 0, 0.9);
  transform: scale(1.1);
}

.image-viewer {
  width: 100%;
  height: 80vh;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f8f9fa;
}

.modal-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.1s ease;
  cursor: grab;
}

.modal-image:active {
  cursor: grabbing;
}

.image-controls {
  display: flex;
  justify-content: center;
  gap: 10px;
  padding: 15px;
  background: white;
  border-top: 1px solid #eee;
}

.control-btn {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.control-btn:hover {
  background: #f0f0f0;
  border-color: #ccc;
}

.control-btn:active {
  background: #e0e0e0;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .modal-content {
    max-width: 100vw;
    max-height: 100vh;
    border-radius: 0;
  }
  
  .image-viewer {
    height: calc(100vh - 80px);
  }
  
  .control-btn {
    padding: 10px 12px;
    font-size: 12px;
  }
}
</style>/