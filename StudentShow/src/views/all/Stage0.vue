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
              请观察下方的地铁路线图，思考地铁系统中最基本的组成单元是什么，
              以及这些单元如何在计算机中以数据的形式存储和表示。
            </p>
          </div>
          
          <!-- 图片展示区域 -->
          <div class="image-section">
            <div class="image-container">
              <img 
                src="/stage0.png" 
                alt="地铁路线图" 
                class="question-image"
                @error="handleImageError"
              />
              <div class="image-caption">
                长春地铁5号线路线示意图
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
              <template #extra>
                <el-button type="primary" @click="goToNextStage">
                  进入阶段一
                </el-button>
              </template>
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
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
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

.image-section {
  margin: 30px 0;
  text-align: center;
}

.image-container {
  display: inline-block;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  background: white;
  padding: 15px;
}

.question-image {
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  display: block;
  margin: 0 auto;
}

.image-caption {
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
  
  .image-container {
    padding: 10px;
  }
  
  .submit-btn {
    width: 100%;
    max-width: 300px;
  }
}
</style>/