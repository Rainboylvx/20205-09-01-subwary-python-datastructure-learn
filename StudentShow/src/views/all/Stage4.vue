<template>
  <div class="stage4-container">
    <!-- 标题区域 -->
    <div class="stage-header">
      <h1 class="stage-title">阶段五：数据建模过程总结</h1>
      <p class="stage-description">
        经过5号线加入智慧导航这一实际活动，请你用自己的思路概括：在实际问题的解决中，从现实世界到计算机世界，从实际问题的提出到利用计算机信息系统解决问题的数据建模过程中数据的产生和形成的一般步骤。
      </p>
    </div>

    <!-- 学习回顾区域 -->
    <div class="review-section">
      <div class="review-card">
        <h3 class="review-title">学习历程回顾</h3>
        <div class="learning-journey">
          <div class="journey-item">
            <div class="journey-icon stage1-icon">1</div>
            <div class="journey-content">
              <h4>阶段一：问题提出</h4>
              <p>从现实世界的交通出行问题出发，明确需要解决的具体问题</p>
            </div>
          </div>
          
          <div class="journey-item">
            <div class="journey-icon stage2-icon">2</div>
            <div class="journey-content">
              <h4>阶段二：数据类型选择</h4>
              <p>分析地铁站点的特征，选择合适的数据类型来表示各种属性</p>
            </div>
          </div>
          
          <div class="journey-item">
            <div class="journey-icon stage3-icon">3</div>
            <div class="journey-content">
              <h4>阶段三：数据管理方式</h4>
              <p>探讨如何组织和管理站点数据，选择适当的数据结构</p>
            </div>
          </div>
          
          <div class="journey-item">
            <div class="journey-icon stage4-icon">4</div>
            <div class="journey-content">
              <h4>阶段四：路线管理</h4>
              <p>分析不同导航需求，理解不同数据结构的应用场景</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 思考引导区域 -->
    <div class="thinking-guide">
      <div class="guide-card">
        <h3 class="guide-title">思考引导</h3>
        <div class="guide-content">
          <div class="guide-questions">
            <div class="question-group">
              <h4>🤔 请思考以下问题：</h4>
              <ul>
                <li>从现实世界的交通问题到计算机中的数据表示，经历了哪些关键步骤？</li>
                <li>数据类型的选择依据是什么？如何从实际特征映射到计算机数据类型？</li>
                <li>不同的应用需求如何影响数据结构的选择？</li>
                <li>在整个数据建模过程中，哪些环节最为重要？为什么？</li>
              </ul>
            </div>
            
            <div class="modeling-process">
              <h4>💡 数据建模的一般过程：</h4>
              <div class="process-steps">
                <div class="step-item">
                  <span class="step-number">1</span>
                  <span class="step-text">问题分析与需求确定</span>
                </div>
                <div class="step-arrow">→</div>
                <div class="step-item">
                  <span class="step-number">2</span>
                  <span class="step-text">现实对象特征识别</span>
                </div>
                <div class="step-arrow">→</div>
                <div class="step-item">
                  <span class="step-number">3</span>
                  <span class="step-text">数据类型映射</span>
                </div>
                <div class="step-arrow">→</div>
                <div class="step-item">
                  <span class="step-number">4</span>
                  <span class="step-text">数据结构选择</span>
                </div>
                <div class="step-arrow">→</div>
                <div class="step-item">
                  <span class="step-number">5</span>
                  <span class="step-text">系统实现与优化</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 思路提交区域 -->
    <div class="submission-section">
      <div class="submission-card">
        <h3 class="submission-title">请提交您的思路总结</h3>
        <div class="submission-content">
          <div class="submission-form" v-if="!isSubmitted">
            <div class="form-description">
              <p>请根据您在前面四个阶段的学习体验，总结从现实世界到计算机世界的数据建模过程。</p>
              <p class="form-hint">
                <strong>提示：</strong>可以从问题识别、数据抽象、类型选择、结构设计、系统实现等角度来思考。
              </p>
            </div>
            
            <div class="input-group">
              <label for="summary-input" class="input-label">您的思路总结：</label>
              <el-input
                id="summary-input"
                v-model="studentSummary"
                type="textarea"
                :rows="8"
                placeholder="请在这里输入您对数据建模过程的理解和总结...

例如：
1. 首先分析现实问题，确定需要解决的具体需求
2. 识别现实对象的关键特征和属性
3. 将现实特征映射到合适的数据类型
4. 根据应用需求选择恰当的数据结构
5. 实现并优化数据管理系统
..."
                maxlength="2000"
                show-word-limit
                :disabled="submitting"
                class="summary-textarea"
              />
            </div>
            
            <div class="word-count-info">
              <span class="word-count">字数：{{ studentSummary.length }}/2000</span>
              <span class="min-words" :class="{ 'met': studentSummary.length >= 200 }">
                (建议至少200字)
              </span>
            </div>
            
            <div class="submit-actions">
              <el-button 
                type="primary" 
                size="large"
                @click="submitSummary"
                :disabled="!canSubmit || submitting"
                :loading="submitting"
                class="submit-button"
              >
                {{ submitting ? '提交中...' : '提交思路总结' }}
              </el-button>
            </div>
          </div>

          <!-- 提交成功后的显示 -->
          <div class="submission-success" v-if="isSubmitted">
            <div class="success-icon">✓</div>
            <h4>提交成功！</h4>
            <p>您的思路总结已成功提交，等待老师审核。</p>
            <div class="submitted-content">
              <h5>您提交的内容：</h5>
              <div class="submitted-text">{{ studentSummary }}</div>
            </div>
            <div class="next-steps">
              <p class="next-info">接下来，老师会对您的总结进行评审，并给出相应的反馈。</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 完成统计 -->
    <div class="completion-section" v-if="isSubmitted">
      <div class="completion-card">
        <h3>🎉 恭喜完成所有学习阶段！</h3>
        <div class="completion-stats">
          <div class="stat-item">
            <span class="stat-number">5</span>
            <span class="stat-label">个学习阶段</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">{{ totalQuestions }}</span>
            <span class="stat-label">道练习题目</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">1</span>
            <span class="stat-label">份思路总结</span>
          </div>
        </div>
        <p class="completion-message">
          通过本次学习，您已经掌握了从现实问题到计算机解决方案的数据建模基本过程。
          这些知识将为您后续的计算机科学学习奠定坚实的基础。
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/useUserStore'
import { questionApi } from '@/api'

console.log('Stage4.vue: 组件初始化')

const userStore = useUserStore()

// 响应式数据
const studentSummary = ref('')
const submitting = ref(false)
const isSubmitted = ref(false)
const totalQuestions = ref(12) // 前面阶段的题目总数

// 计算属性
const canSubmit = computed(() => {
  return studentSummary.value.trim().length >= 50 // 至少50个字符
})

// 方法
const submitSummary = async () => {
  if (!canSubmit.value) {
    ElMessage.warning('请输入至少50个字符的总结')
    return
  }

  if (studentSummary.value.trim().length > 2000) {
    ElMessage.warning('总结内容不能超过2000个字符')
    return
  }

  submitting.value = true

  try {
    // 准备提交数据
    const questionData = {
      id: 'stage4_data_modeling_summary',
      title: '阶段五：数据建模过程总结',
      description: '学生对从现实世界到计算机世界数据建模过程的思路总结',
      group: userStore.userGroup,
      stage: 4,
      needTeacherCheck: true,
      baseScore: 0, // 由老师评分
      isReviewed: false,
      questionType: 'summary_reflection',
      answer: JSON.stringify({
        summary: studentSummary.value.trim(),
        wordCount: studentSummary.value.trim().length,
        submittedAt: new Date().toISOString()
      })
    }

    // 使用API模块提交到后台
    const response = await questionApi.createQuestion(questionData)
    
    console.log('提交的思路总结:', studentSummary.value)
    console.log('提交响应:', response)
    
    if (response) {
      isSubmitted.value = true
      
      ElMessage.success('思路总结提交成功！等待老师审核')
      
      // 庆祝动画
      import('@/api/confetti').then(({ celebtrate }) => {
        celebtrate()
      })
      
    } else {
      throw new Error('提交失败')
    }
    
  } catch (error) {
    console.error('Submit error:', error)
    
    if (error.response) {
      const errorMessage = error.response.data?.message || '服务器错误'
      ElMessage.error(`提交失败：${errorMessage}`)
    } else if (error.request) {
      ElMessage.error('网络错误，请检查网络连接')
    } else {
      ElMessage.error('提交失败，请重试')
    }
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  console.log('Stage4.vue: 组件已挂载')
  console.log('当前用户组:', userStore.userGroup)
})
</script>

<style scoped>
.stage4-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.stage-header {
  text-align: center;
  margin-bottom: 40px;
}

.stage-title {
  font-size: 28px;
  color: #2c3e50;
  margin-bottom: 15px;
  font-weight: 600;
}

.stage-description {
  font-size: 16px;
  color: #5a6c7d;
  line-height: 1.8;
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #3498db;
}

/* 学习回顾区域 */
.review-section {
  margin-bottom: 40px;
}

.review-card {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border: 2px solid #e1e8ed;
}

.review-title {
  color: #2c3e50;
  font-size: 20px;
  margin-bottom: 25px;
  text-align: center;
  font-weight: 600;
}

.learning-journey {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.journey-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.journey-item:hover {
  background: #e9ecef;
  transform: translateX(5px);
}

.journey-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 18px;
  flex-shrink: 0;
}

.stage1-icon { background: #e74c3c; }
.stage2-icon { background: #f39c12; }
.stage3-icon { background: #27ae60; }
.stage4-icon { background: #8e44ad; }

.journey-content h4 {
  color: #2c3e50;
  margin-bottom: 5px;
  font-size: 16px;
}

.journey-content p {
  color: #5a6c7d;
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
}

/* 思考引导区域 */
.thinking-guide {
  margin-bottom: 40px;
}

.guide-card {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border: 2px solid #e1e8ed;
}

.guide-title {
  color: #2c3e50;
  font-size: 20px;
  margin-bottom: 25px;
  text-align: center;
  font-weight: 600;
}

.guide-questions {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.question-group h4 {
  color: #2c3e50;
  font-size: 16px;
  margin-bottom: 15px;
}

.question-group ul {
  color: #5a6c7d;
  line-height: 1.6;
  padding-left: 20px;
}

.question-group li {
  margin-bottom: 8px;
}

.modeling-process h4 {
  color: #2c3e50;
  font-size: 16px;
  margin-bottom: 20px;
}

.process-steps {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  justify-content: center;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 15px;
  background: #f0f7ff;
  border-radius: 8px;
  border: 2px solid #409eff;
  min-width: 120px;
}

.step-number {
  width: 24px;
  height: 24px;
  background: #409eff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 12px;
}

.step-text {
  font-size: 12px;
  color: #2c3e50;
  text-align: center;
  font-weight: 500;
}

.step-arrow {
  color: #409eff;
  font-size: 18px;
  font-weight: bold;
}

/* 提交区域 */
.submission-section {
  margin-bottom: 40px;
}

.submission-card {
  background: white;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border: 2px solid #67c23a;
}

.submission-title {
  color: #2c3e50;
  font-size: 20px;
  margin-bottom: 20px;
  text-align: center;
  font-weight: 600;
}

.form-description {
  margin-bottom: 25px;
  padding: 15px;
  background: #f0f9ff;
  border-radius: 6px;
  border-left: 4px solid #409eff;
}

.form-description p {
  color: #2c3e50;
  margin-bottom: 10px;
  line-height: 1.6;
}

.form-hint {
  color: #5a6c7d !important;
  font-size: 14px;
}

.input-group {
  margin-bottom: 15px;
}

.input-label {
  display: block;
  color: #2c3e50;
  font-weight: 500;
  margin-bottom: 10px;
  font-size: 16px;
}

.summary-textarea {
  width: 100%;
}

.word-count-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-size: 14px;
}

.word-count {
  color: #5a6c7d;
}

.min-words {
  color: #f56c6c;
  transition: color 0.3s ease;
}

.min-words.met {
  color: #67c23a;
}

.submit-actions {
  text-align: center;
}

.submit-button {
  padding: 12px 40px;
  font-size: 16px;
  font-weight: 600;
}

/* 提交成功 */
.submission-success {
  text-align: center;
}

.success-icon {
  width: 60px;
  height: 60px;
  background: #67c23a;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  margin: 0 auto 20px;
}

.submission-success h4 {
  color: #2c3e50;
  font-size: 20px;
  margin-bottom: 10px;
}

.submission-success > p {
  color: #67c23a;
  font-size: 16px;
  margin-bottom: 20px;
}

.submitted-content {
  margin: 20px 0;
  text-align: left;
}

.submitted-content h5 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.submitted-text {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 6px;
  border-left: 4px solid #67c23a;
  color: #2c3e50;
  line-height: 1.6;
  white-space: pre-wrap;
}

.next-steps {
  margin-top: 20px;
  padding: 15px;
  background: #fff7e6;
  border-radius: 6px;
  border: 1px solid #ffd666;
}

.next-info {
  color: #ad6800;
  margin: 0;
  text-align: center;
}

/* 完成统计 */
.completion-section {
  margin-bottom: 40px;
}

.completion-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.completion-card h3 {
  font-size: 24px;
  margin-bottom: 25px;
  font-weight: 600;
}

.completion-stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 25px;
  flex-wrap: wrap;
  gap: 20px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.stat-number {
  font-size: 36px;
  font-weight: bold;
  color: #fff;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
}

.completion-message {
  font-size: 16px;
  line-height: 1.6;
  opacity: 0.95;
  max-width: 600px;
  margin: 0 auto;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .stage4-container {
    padding: 15px;
  }
  
  .stage-title {
    font-size: 22px;
  }
  
  .stage-description {
    font-size: 14px;
    padding: 15px;
  }
  
  .process-steps {
    flex-direction: column;
  }
  
  .step-arrow {
    transform: rotate(90deg);
  }
  
  .journey-item {
    flex-direction: column;
    text-align: center;
    gap: 15px;
  }
  
  .completion-stats {
    flex-direction: column;
    gap: 15px;
  }
  
  .review-card, .guide-card, .submission-card {
    padding: 20px;
  }
}
</style>
