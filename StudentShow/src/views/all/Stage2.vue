<template>
  <div class="stage2-container">
    <!-- 标题区域 -->
    <div class="stage-header">
      <h1 class="stage-title">阶段二：数据类型选择</h1>
      <p class="stage-description">
        {{ currentQuestionData.description }}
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
          <h3>{{ currentQuestionData.title }}</h3>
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
            <p>{{ currentQuestionData.question }}</p>
          </div>
          
          <!-- 题目图片 -->
          <div class="question-image-section" v-if="currentQuestionData.image">
            <div class="image-container">
              <img 
                :src="`/${currentQuestionData.image}`" 
                :alt="currentQuestionData.title" 
                class="question-image clickable-image"
                @error="handleImageError"
                @click="openImageModal"
                title="点击查看大图"
              />
            </div>
          </div>
          
          <!-- 选项区域 -->
          <div class="options-section">
            <h4>请选择正确答案：</h4>
            <div class="options-list">
              <div 
                v-for="option in currentQuestionData.options" 
                :key="option.value"
                class="option-item"
                :class="{ 'selected': selectedOption === option.value }"
                @click="handleOptionClick(option.value)"
              >
                <el-radio 
                  :model-value="selectedOption"
                  :label="option.value"
                  @change="handleRadioChange"
                  :disabled="isCompleted"
                >
                  {{ option.label }}
                </el-radio>
              </div>
            </div>
          </div>

          <!-- 提交按钮 -->
          <div class="submit-section" v-if="!isCompleted">
            <el-button 
              type="primary" 
              @click="submitAnswer"
              :disabled="!selectedOption"
              :loading="submitting"
            >
              提交答案
            </el-button>
          </div>

          <!-- 分数显示区域 -->
          <ScoreDisplay 
            v-if="isCompleted" 
            :currentScore="currentScore" 
            :totalScore="10" 
          />

          <!-- 答案展示 -->
          <div v-if="isCompleted" class="answer-display">
            <h4>正确答案解析：</h4>
            <div class="correct-answer">
              <p><strong>正确答案：</strong> {{ currentQuestionData.correctAnswerLabel }}</p>
              <div class="explanation">
                <h5>解析：</h5>
                <p>{{ currentQuestionData.explanation }}</p>
              </div>
              
              <div class="your-answer">
                <h5>您的答案：</h5>
                <el-tag 
                  :type="selectedOption === currentQuestionData.correctAnswer ? 'success' : 'danger'"
                  size="large"
                >
                  {{ getSelectedOptionLabel() }}
                </el-tag>
                <span v-if="selectedOption === currentQuestionData.correctAnswer" class="correct-icon">✓ 回答正确！</span>
                <span v-else class="incorrect-icon">✗ 回答错误</span>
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

    <!-- 图片放大模态框 -->
    <div v-if="showImageModal" class="image-modal" @click="closeImageModal">
      <div class="modal-content" @click.stop>
        <button class="modal-close" @click="closeImageModal">×</button>
        <div class="image-viewer">
          <img 
            :src="`/${currentQuestionData.image}`" 
            :alt="currentQuestionData.title" 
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
import { ElMessage } from 'element-plus'
import { changchunLine5Stations } from '@/data/subwayStations'
import { useUserStore } from '@/store/useUserStore'
import { questionApi } from '@/api'
import { celebtrate } from '@/api/confetti'
import ScoreDisplay from '@/components/ScoreDisplay.vue'

console.log('Stage2.vue: 组件初始化')

const userStore = useUserStore()
const currentGroup = computed(() => userStore.userGroup)

// 题目数据
const questionData = {
  1: {
    title: "长春地铁线路管理",
    description: "长春地铁目前正在运营的线路有：1号线,2号线,3号线,4号线,6号线,8号线，这些线路之间的管理最适合用什么数据集管理类型？",
    question: "长春地铁目前正在运营的线路有：1号线,2号线,3号线,4号线,6号线,8号线，这些线路之间的管理最适合用什么数据集管理类型？",
    image: "stage2-group1.png",
    options: [
      { value: "A 集合", label: "A 集合" },
      { value: "B 列表", label: "B 列表" },
      { value: "C 元组", label: "C 元组" },
      { value: "D 字典", label: "D 字典" }
    ],
    correctAnswer: "A",
    correctAnswerLabel: "A 集合",
    explanation: "集合（Set）最适合管理地铁线路，因为线路之间没有重复，且不需要保持特定顺序，集合提供了高效的查找和去重功能。"
  },
  2: {
    title: "站点特征数据整合",
    description: "\"西南枢纽\"站有多个特征，如\"name\"的值为\"西南枢纽\"，\"id_number\"的值为501，\"to_next_distance\"的值为2.8，\"is_transfer\"的属性为False，如果要把这个站点的所有特征进行数据整合，最适合用什么数据集管理类型？",
    question: "\"西南枢纽\"站有多个特征，如\"name\"的值为\"西南枢纽\"，\"id_number\"的值为501，\"to_next_distance\"的值为2.8，\"is_transfer\"的属性为False，如果要把这个站点的所有特征进行数据整合，最适合用什么数据集管理类型？",
    image: "stage2-group2.png",
    options: [
      { value: "A 集合", label: "A 集合" },
      { value: "B 列表", label: "B 列表" },
      { value: "C 元组", label: "C 元组" },
      { value: "D 字典", label: "D 字典" }
    ],
    correctAnswer: "D",
    correctAnswerLabel: "D 字典",
    explanation: "字典（Dict）最适合存储站点的多个特征，因为它使用键值对的形式，可以通过特征名（如'name'、'id_number'）直接访问对应的值，结构清晰，便于管理和查找。"
  },
  3: {
    title: "地铁线路站点顺序",
    description: "地铁5号线总共有18个站，从起点西南枢纽到终点东大街依次经过的站点的数据，最适合用什么数据集管理类型？",
    question: "地铁5号线总共有18个站，从起点西南枢纽到终点东大街依次经过的站点的数据，最适合用什么数据集管理类型？",
    image: "stage2-group3.png",
    options: [
      { value: "A 集合", label: "A 集合" },
      { value: "B 列表", label: "B 列表" },
      { value: "C 元组", label: "C 元组" },
      { value: "D 字典", label: "D 字典" }
    ],
    correctAnswer: "B",
    correctAnswerLabel: "B 列表",
    explanation: "列表（List）最适合存储地铁线路的站点顺序，因为站点有明确的先后顺序关系，列表保持元素的插入顺序，支持按索引访问，便于表示从起点到终点的线性路径。"
  },
  4: {
    title: "站点位置坐标记录",
    description: "如果在导航中，要为超强街站加入一个特征\"position\"，记录该站点的经纬度，实际位置为东经125.23，北纬43.80，现在需要记录的数据有\"东经\"，125.23，\"北纬\"，43.80，这些数据内容和顺序位置都不能更改，最适合用什么数据集管理类型？",
    question: "如果在导航中，要为超强街站加入一个特征\"position\"，记录该站点的经纬度，实际位置为东经125.23，北纬43.80，现在需要记录的数据有\"东经\"，125.23，\"北纬\"，43.80，这些数据内容和顺序位置都不能更改，最适合用什么数据集管理类型？",
    image: "stage2-group4.png",
    options: [
      { value: "A 集合", label: "A 集合" },
      { value: "B 列表", label: "B 列表" },
      { value: "C 元组", label: "C 元组" },
      { value: "D 字典", label: "D 字典" }
    ],
    correctAnswer: "C",
    correctAnswerLabel: "C 元组",
    explanation: "元组（Tuple）最适合记录经纬度坐标，因为坐标数据是固定不变的，元组的不可变性确保数据不会被意外修改，同时保持了顺序（东经在前，北纬在后），符合坐标表示的标准格式。"
  }
}

// 响应式数据
const submitting = ref(false)
const isCompleted = ref(false)
const selectedOption = ref('')
const currentScore = ref(0)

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

// 动画相关
const animationPlaying = ref(false)
const animatedStations = ref([])
const currentAnimationStation = ref('')
const animationProgress = ref(0)

// 所有站点数据
const allStations = changchunLine5Stations

// 计算属性
const currentQuestionData = computed(() => {
  const group = currentGroup.value || 1
  return questionData[group] || questionData[1]
})

const currentQuestion = computed(() => ({
  id: `stage2_group${currentGroup.value}`,
  title: `阶段二：数据类型选择 - ${currentQuestionData.value.title}`,
  description: currentQuestionData.value.description,
  group: currentGroup.value,
  stage: 2,
  needTeacherCheck: true,
  baseScore: 50,
  answer: selectedOption.value,
  questionType: 'single_choice'
}))

const getSelectedOptionLabel = () => {
  if (!selectedOption.value) return ''
  const option = currentQuestionData.value.options.find(opt => opt.value === selectedOption.value)
  return option ? option.label : selectedOption.value
}

// 方法
const handleOptionClick = (value) => {
  if (isCompleted.value) return
  selectedOption.value = value
}

const handleRadioChange = (value) => {
  if (isCompleted.value) return
  selectedOption.value = value
}

const handleImageError = (event) => {
  console.error('图片加载失败:', event)
  ElMessage.warning('图片加载失败，请检查网络连接')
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

const submitAnswer = async () => {
  if (!selectedOption.value) {
    ElMessage.warning('请选择一个答案')
    return
  }

  submitting.value = true
  
  try {
    // 计算得分
    const isCorrect = selectedOption.value === currentQuestionData.value.correctAnswerLabel
    const score = isCorrect ? 10 : 0
    currentScore.value = score

    if (isCorrect) {
      celebtrate()
    }

    // 准备答案数据
    const answerData = {
      question: currentQuestionData.value.question,
      selectedOption: selectedOption.value,
      isCorrect: isCorrect,
      score: score,
      correctAnswer: currentQuestionData.value.correctAnswerLabel
    }

    // 使用API模块提交到后台
    const response = await questionApi.createQuestion({
      ...currentQuestion.value,
      isReviewed: true,
      baseScore: score,
      answer: JSON.stringify(answerData),
    })
    
    console.log('选择的答案:', selectedOption.value)
    console.log('提交响应:', response)
    
    if (response) {
      // 标记为已完成
      isCompleted.value = true
      
      if (isCorrect) {
        ElMessage.success(`答案正确！得分：${score}分`)
      } else {
        ElMessage.info(`答案错误，得分：${score}分`)
      }
      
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



// 键盘事件处理
const handleKeydown = (event) => {
  if (event.key === 'Escape' && showImageModal.value) {
    closeImageModal()
  }
}

onMounted(() => {
  console.log('Stage2.vue: 组件已挂载')
  console.log('当前用户组:', currentGroup.value)
  console.log('当前题目数据:', currentQuestionData.value)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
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

/* 题目图片样式 */
.question-image-section {
  margin: 20px 0;
  text-align: center;
}

.question-image-section .image-container {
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

.options-section h4 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.options-list {
  display: flex;
  flex-direction: column;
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

.correct-icon {
  color: #67c23a;
  font-weight: bold;
  margin-left: 10px;
}

.incorrect-icon {
  color: #f56c6c;
  font-weight: bold;
  margin-left: 10px;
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
</style>

