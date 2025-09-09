<template>
  <div class="stage2-container">
    <!-- 标题区域 -->
    <div class="stage-header">
      <h1 class="stage-title">阶段三：站点管理</h1>
      <p class="stage-description">
        要建立完整5号线的路线信息，如何将数据整合？从西南枢纽站到东大街站，需要选择合适的数据管理（组合）方式存储整个线路的所有站点信息。
      </p>
    </div>

    <!-- 探究问题区域 -->
    <div class="exploration-section">
      <div class="exploration-card">
        <h3 class="exploration-title">探究问题三：</h3>
        <div class="exploration-content">
          <p class="exploration-question">
            "现在我们用四个独立的变量表示了一个站点的不同特征属性。但这样管理分散，不方便。Python有没有一种方式，可以把一个事物的多个属性'打包'在一起管理？"
          </p>
          <p class="exploration-description">
            在计算机中如何管理地铁站点的属性和5号线的全部站点之间的联系？
          </p>
          
          <!-- 图片展示 -->
          <div class="image-section">
            <div class="image-container">
              <img 
                src="/stage2.png" 
                alt="数据管理方式示意图"
                class="stage-image"
              />
            </div>
          </div>
          
          <!-- 微课视频 -->
          <div class="micro-course-section">
            <h4>微课</h4>
            <div class="video-container">
              <video 
                controls 
                width="100%" 
                height="400"
                preload="metadata"
                class="micro-course-video"
              >
                <source src="/stage2.mp4" type="video/mp4">
                您的浏览器不支持视频播放。
              </video>
            </div>
          </div>
          
          <!-- 数据管理方式说明 -->
          <div class="data-types-explanation">
            <h4>四种数据管理方式：</h4>
            <div class="data-types-grid">
              <div class="data-type-card">
                <h5>List：</h5>
                <p>有序集合，适合顺序访问</p>
              </div>
              <div class="data-type-card">
                <h5>Tuple：</h5>
                <p>不可变序列，适合固定数据</p>
              </div>
              <div class="data-type-card">
                <h5>Set：</h5>
                <p>无序不重复集合，快速查找</p>
              </div>
              <div class="data-type-card">
                <h5>Dictionary：</h5>
                <p>键值对映射，直接访问</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 题目区域 -->
    <div class="question-section">
      <div class="question-card">
        <div class="question-header">
          <h3>数据管理方式选择</h3>
          <div class="question-status">
            <el-tag 
              :type="isCompleted ? 'success' : 'primary'"
              size="small"
            >
              {{ isCompleted ? '已完成' : '进行中' }}
            </el-tag>
          </div>
        </div>
        
        <div class="question-content">
          <div class="question-text">
            <p>要建立完整5号线的路线信息，从西南枢纽站到东大街站，可以选择用什么样的数据管理（组合）方式存储整个线路的所有站点信息？</p>
            <p class="hint">请从数据类型和数据管理方式中选择一个或多个：</p>
          </div>
          
          <!-- 选项区域 -->
          <div class="options-section">
            <h4>请选择合适的数据管理方式：</h4>
            <div class="options-grid">
              <div 
                v-for="option in dataManagementOptions" 
                :key="option.value"
                class="option-item"
                :class="{ 'selected': selectedOptions.includes(option.value) }"
                @click="handleOptionItemClick(option.value)"
              >
                <el-checkbox 
                  :model-value="selectedOptions.includes(option.value)"
                  @change="(checked) => handleCheckboxChange(option.value, checked)"
                  @click.stop
                  :disabled="isCompleted"
                >
                  {{ option.label }}
                </el-checkbox>
              </div>
            </div>
          </div>

          <!-- 提交按钮 -->
          <div class="submit-section" v-if="!isCompleted">
            <el-button 
              type="primary" 
              @click="submitAnswer"
              :disabled="selectedOptions.length === 0"
              :loading="submitting"
            >
              提交答案
            </el-button>
          </div>

          <!-- 分数显示区域 -->
          <ScoreDisplay 
            v-if="isCompleted" 
            :currentScore="currentScore" 
            :totalScore="50" 
          />

          <!-- 答案展示 -->
          <div v-if="isCompleted" class="answer-display">
            <h4>正确答案解析：</h4>
            <div class="correct-answer">
              <p><strong>最佳答案：</strong> H 列表 （List）</p>
              <div class="explanation">
                <h5>解析：</h5>
                <ul>
                  <li><strong>列表（List）</strong>是存储地铁站点信息的最佳选择，因为：
                    <ul>
                      <li>站点有固定的顺序关系（从起点到终点）</li>
                      <li>支持按索引访问特定站点</li>
                      <li>可以动态增加或删除站点</li>
                      <li>保持数据的顺序性和连续性</li>
                    </ul>
                  </li>
                  <li><strong>字典（Dict）</strong>也可以作为辅助结构，用于根据站点名快速查找站点信息</li>
                </ul>
              </div>
              
              <div class="your-answer">
                <h5>您的答案：</h5>
                <div class="selected-options">
                  <el-tag 
                    v-for="option in selectedOptions" 
                    :key="option"
                    :type="isCorrectOption(option) ? 'success' : 'warning'"
                    style="margin-right: 8px; margin-bottom: 8px;"
                  >
                    {{ getOptionLabel(option) }}
                  </el-tag>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 线路演示动画 -->
    <div v-if="isCompleted" class="animation-section">
      <h3>5号线完整路线演示</h3>
      <div class="animation-controls">
        <el-button @click="playRouteAnimation" :loading="animationPlaying">
          {{ animationPlaying ? '播放中...' : '播放路线动画' }}
        </el-button>
        <el-button @click="resetAnimation" :disabled="animationPlaying">
          重置动画
        </el-button>
      </div>
      
      <!-- 动画进度 -->
      <div v-if="animationPlaying" class="animation-progress">
        <p>正在展示：{{ currentAnimationStation }}</p>
        <el-progress 
          :percentage="animationProgress" 
          :stroke-width="8"
          color="#67c23a"
        />
      </div>
      
      <!-- 站点列表展示 -->
      <div class="stations-list">
        <h4>长春地铁5号线站点列表：</h4>
        <div class="stations-grid">
          <div 
            v-for="(station, index) in allStations" 
            :key="station.id"
            class="station-item"
            :class="{ 
              'animated': animatedStations.includes(station.id),
              'current': currentAnimationStation === station.name 
            }"
          >
            <div class="station-number">{{ index + 1 }}</div>
            <div class="station-info">
              <div class="station-name">{{ station.name }}</div>
              <div class="station-type">{{ station.stationType }}</div>
            </div>
            <div class="station-arrow" v-if="index < allStations.length - 1">→</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 数据结构知识点 -->
    <div class="knowledge-section">
      <h3>数据结构知识点</h3>
      <div class="knowledge-cards">
        <div class="knowledge-card">
          <h4>线性结构 - 列表（List）</h4>
          <p>地铁线路是典型的线性结构，站点按顺序排列，每个站点都有明确的前驱和后继关系。</p>
          <ul>
            <li>支持顺序访问和随机访问</li>
            <li>保持元素的插入顺序</li>
            <li>动态增长和缩减</li>
          </ul>
        </div>
        
        <div class="knowledge-card">
          <h4>映射结构 - 字典（Dictionary）</h4>
          <p>可以用站点名作为键，站点信息作为值，实现快速查找。</p>
          <ul>
            <li>键值对存储</li>
            <li>O(1)平均查找时间</li>
            <li>支持快速检索</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { changchunLine5Stations, dataManagementOptions } from '@/data/subwayStations'
import { useUserStore } from '@/store/useUserStore'
import { questionApi } from '@/api'
import { celebtrate } from '@/api/confetti'
import ScoreDisplay from '@/components/ScoreDisplay.vue'

console.log('Stage2.vue: 组件初始化')

const userStore = useUserStore()
const currentGroup = computed(() => userStore.userGroup)

// 响应式数据
const submitting = ref(false)
const isCompleted = ref(false)
const selectedOptions = ref([])
const currentScore = ref(0)

// 动画相关
const animationPlaying = ref(false)
const animatedStations = ref([])
const currentAnimationStation = ref('')
const animationProgress = ref(0)

// 所有站点数据
const allStations = changchunLine5Stations

// 正确答案（最佳答案是列表，字典也可以作为辅助）
const correctOptions = ['list', 'dict']
const bestAnswer = 'list'

// 当前题目信息
const currentQuestion = {
  id: 'stage2_all_groups',
  title: '阶段三：站点管理 - 数据管理方式选择',
  description: '要建立完整5号线的路线信息，从西南枢纽站到东大街站，可以选择用什么样的数据管理（组合）方式存储整个线路的所有站点信息？',
  group: 'all',
  stage: 2,
  needTeacherCheck: true,
  baseScore: 10,
  answer: '',
  questionType: 'data_management_selection'
}

// 计算属性
const isCorrectOption = (option) => {
  return correctOptions.includes(option)
}

const getOptionLabel = (value) => {
  const option = dataManagementOptions.find(opt => opt.value === value)
  return option ? option.label : value
}

// 方法
const toggleOption = (value) => {
  if (isCompleted.value) return
  
  const index = selectedOptions.value.indexOf(value)
  if (index > -1) {
    selectedOptions.value.splice(index, 1)
  } else {
    selectedOptions.value.push(value)
  }
}

const handleCheckboxChange = (value, checked) => {
  if (isCompleted.value) return
  
  console.log('Checkbox change:', value, checked)
  
  if (checked) {
    // 如果勾选且不在列表中，添加
    if (!selectedOptions.value.includes(value)) {
      selectedOptions.value.push(value)
    }
  } else {
    // 如果取消勾选且在列表中，移除
    const index = selectedOptions.value.indexOf(value)
    if (index > -1) {
      selectedOptions.value.splice(index, 1)
    }
  }
}

// 处理点击 option-item 的事件
const handleOptionItemClick = (value) => {
  if (isCompleted.value) return
  
  // 切换选中状态
  const isCurrentlySelected = selectedOptions.value.includes(value)
  handleCheckboxChange(value, !isCurrentlySelected)
}

const submitAnswer = async () => {
  if (selectedOptions.value.length === 0) {
    ElMessage.warning('请至少选择一个选项')
    return
  }

  submitting.value = true
  
  try {
    // 计算得分
    let score = 0
    if (selectedOptions.value.includes(bestAnswer)) {
      score = 50 // 选择了最佳答案
    } else if (selectedOptions.value.some(opt => correctOptions.includes(opt))) {
      score = 30 // 选择了正确答案但不是最佳
    } else {
      score = 10 // 基础分
    }

    // 保存分数到响应式变量
    currentScore.value = score

    if(score == 50) {
      celebtrate()
    }

    // 准备答案数据
    const answerData = {
      selectedOptions: selectedOptions.value,
      baseScore: score,
      correctOptions: correctOptions,
      bestAnswer: bestAnswer
    }

    // 使用API模块提交到后台
    const response = await questionApi.createQuestion({
      ...currentQuestion,
      group: userStore.userGroup,
      answer: JSON.stringify(answerData),
    })
    
    console.log('选择的选项:', selectedOptions.value)
    console.log('提交响应:', response)
    
    if (response) {
      // 标记为已完成
      isCompleted.value = true
      
      ElMessage.success(`提交成功！得分：${score}分`)
      
      console.log('提交成功:', response)
    } else {
      throw new Error('提交失败')
    }
    
  } catch (error) {
    console.error('Submit error:', error)
    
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

const playRouteAnimation = async () => {
  if (animationPlaying.value) return
  
  animationPlaying.value = true
  animatedStations.value = []
  animationProgress.value = 0
  
  const totalStations = allStations.length
  
  for (let i = 0; i < totalStations; i++) {
    const station = allStations[i]
    currentAnimationStation.value = station.name
    animatedStations.value.push(station.id)
    animationProgress.value = Math.round(((i + 1) / totalStations) * 100)
    
    // 等待动画效果
    await new Promise(resolve => setTimeout(resolve, 800))
  }
  
  currentAnimationStation.value = '动画完成'
  animationPlaying.value = false
  
  ElMessage.success('路线演示完成！')
}

const resetAnimation = () => {
  animatedStations.value = []
  currentAnimationStation.value = ''
  animationProgress.value = 0
}



onMounted(() => {
  console.log('Stage2.vue: 组件已挂载')
  console.log('当前用户组:', currentGroup.value)
})
</script>

<style scoped>
.stage2-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.exploration-section {
  margin-bottom: 30px;
}

.exploration-card {
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 20px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
}

.exploration-title {
  color: #2c3e50;
  font-size: 20px;
  margin-bottom: 15px;
  font-weight: 600;
}

.exploration-content {
  line-height: 1.6;
}

.exploration-question {
  color: #34495e;
  font-size: 16px;
  margin-bottom: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-left: 4px solid #3498db;
  border-radius: 6px;
}

.exploration-description {
  color: #5a6c7d;
  font-size: 15px;
  margin-bottom: 20px;
  font-style: italic;
}

.image-section {
  margin: 20px 0;
}

.image-container {
  text-align: center;
  background: #f5f5f5;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stage-image {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.micro-course-section {
  margin: 20px 0;
}

.micro-course-section h4 {
  color: #2c3e50;
  font-size: 18px;
  margin-bottom: 15px;
  font-weight: 600;
}

.video-container {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.micro-course-video {
  border-radius: 6px;
  max-width: 100%;
  height: auto;
}

.data-types-explanation {
  margin-top: 20px;
}

.data-types-explanation h4 {
  color: #2c3e50;
  font-size: 18px;
  margin-bottom: 15px;
  font-weight: 600;
}

.data-types-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.data-type-card {
  padding: 15px;
  background: #fff;
  border: 2px solid #e1e8ed;
  border-radius: 8px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.data-type-card:hover {
  border-color: #409eff;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.data-type-card h5 {
  color: #409eff;
  font-size: 16px;
  margin-bottom: 8px;
  font-weight: 600;
}

.data-type-card p {
  color: #5a6c7d;
  font-size: 14px;
  margin: 0;
  line-height: 1.4;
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
  margin-bottom: 30px;
}

.question-card {
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 20px;
  background: white;
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.question-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 18px;
}

.question-text {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 20px;
}

.hint {
  font-weight: 500;
  color: #409eff;
}

.options-section h4 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.option-item {
  padding: 12px;
  border: 2px solid #e1e8ed;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.option-item:hover {
  border-color: #409eff;
  background: #f0f7ff;
}

.option-item.selected {
  border-color: #409eff;
  background: #e7f4ff;
}

.submit-section {
  text-align: center;
  margin-top: 20px;
}

.answer-display {
  margin-top: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #67c23a;
}

.answer-display h4 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.correct-answer {
  margin-bottom: 20px;
}

.explanation {
  margin-top: 10px;
}

.explanation h5 {
  color: #2c3e50;
  margin-bottom: 8px;
}

.explanation ul {
  color: #5a6c7d;
  line-height: 1.6;
}

.your-answer h5 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.animation-section {
  margin: 30px 0;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
}

.animation-section h3 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.animation-controls {
  margin-bottom: 20px;
}

.animation-controls .el-button {
  margin-right: 10px;
}

.animation-progress {
  margin-bottom: 20px;
}

.animation-progress p {
  color: #409eff;
  font-weight: 500;
  margin-bottom: 10px;
}

.stations-list h4 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.stations-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.station-item {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  background: white;
  border: 2px solid #e1e8ed;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.station-item.animated {
  border-color: #67c23a;
  background: #f0f9ff;
  box-shadow: 0 2px 8px rgba(103, 194, 58, 0.3);
}

.station-item.current {
  border-color: #409eff;
  background: #e7f4ff;
  transform: scale(1.05);
}

.station-number {
  width: 24px;
  height: 24px;
  background: #409eff;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  margin-right: 8px;
}

.station-info {
  display: flex;
  flex-direction: column;
}

.station-name {
  font-weight: 500;
  color: #2c3e50;
  font-size: 14px;
}

.station-type {
  font-size: 12px;
  color: #7f8c8d;
}

.station-arrow {
  margin: 0 8px;
  color: #7f8c8d;
  font-weight: bold;
}

.knowledge-section {
  margin-top: 30px;
}

.knowledge-section h3 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.knowledge-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.knowledge-card {
  padding: 20px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e1e8ed;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.knowledge-card h4 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.knowledge-card p {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 10px;
}

.knowledge-card ul {
  color: #7f8c8d;
  line-height: 1.5;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .stage-title {
    font-size: 22px;
  }
  
  .exploration-title {
    font-size: 18px;
  }
  
  .exploration-question {
    font-size: 14px;
    padding: 12px;
  }
  
  .exploration-description {
    font-size: 14px;
  }
  
  .micro-course-section h4 {
    font-size: 16px;
  }
  
  .data-types-explanation h4 {
    font-size: 16px;
  }
  
  .data-types-grid {
    grid-template-columns: 1fr;
  }
  
  .video-container {
    padding: 8px;
  }
  
  .image-container {
    padding: 10px;
  }
  
  .options-grid {
    grid-template-columns: 1fr;
  }
  
  .stations-grid {
    flex-direction: column;
    align-items: stretch;
  }
  
  .station-arrow {
    transform: rotate(90deg);
    margin: 8px 0;
  }
  
  .knowledge-cards {
    grid-template-columns: 1fr;
  }
}
</style>

