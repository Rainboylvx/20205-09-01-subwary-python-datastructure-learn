<template>
  <div class="stage3-container">
    <!-- 标题区域 -->
    <div class="stage-header">
      <h1 class="stage-title">阶段三：路线管理</h1>
      <p class="stage-description">
        从学校出发，在"超强街"进站：遇到以下问题，分析出行需求有何不同，在不同情况下如何梳理站点之间的逻辑联系？
      </p>
    </div>

    <!-- 探究问题区域 -->
    <div class="exploration-section">
      <div class="exploration-card">
        <h3 class="exploration-title">探究问题四：</h3>
        <div class="exploration-content">
          <p class="exploration-question">
            不同路线查询需求下所需要的导航数据信息有何不同，如何分类？
          </p>
          
          <!-- 三种导航需求 -->
          <div class="navigation-needs">
            
            

    
          </div>
          
            <div class="analysis-prompt">
              <p><strong>请利用工具分析数据的逻辑结构，对比不同。</strong></p>
              <a 
                href="https://csacademy.com/app/graph_editor/" 
                target="_blank"
                style="
                  color: #409eff;
                  text-decoration: none;
                  padding: 8px 16px;
                  background: #ecf5ff;
                  border-radius: 4px;
                  border: 1px solid #b3d8ff;
                  display: inline-block;
                  transition: all 0.3s;
                  cursor: pointer;
                  font-weight: 500;
                "
                onmouseover="this.style.background='#409eff';this.style.color='#fff'"
                onmouseout="this.style.background='#ecf5ff';this.style.color='#409eff'"
              >
                👉 点击使用在线绘图工具
              </a>
            </div>

            <!-- 分组题目区域 -->
            <div class="group-question-section">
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
                  
                  <!-- 视频和图片展示区域 - 左右布局 -->
                  <div class="media-section">
                    <!-- 题目视频 - 左侧 -->
                    <div class="video-section" v-if="currentQuestionData.video">
                      <div class="video-container">
                        <video 
                          controls 
                          width="100%" 
                          height="300"
                          preload="metadata"
                          class="question-video"
                        >
                          <source :src="`/${currentQuestionData.video}`" type="video/mp4">
                          您的浏览器不支持视频播放。
                        </video>
                        <p class="video-caption">{{ currentQuestionData.title }}演示视频</p>
                      </div>
                    </div>
                    
                    <!-- 题目图片 - 右侧 -->
                    <div class="image-section" v-if="currentQuestionData.image">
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
                      @click="submitSingleAnswer"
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
                      <p><strong>正确答案：</strong> {{ currentQuestionData.correctAnswer }}</p>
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
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 左侧：长春地铁地图 -->
      <div class="map-section">
        <h3>长春地铁网络图</h3>
        <div class="metro-map">
          <div class="metro-lines">
            <!-- 1号线 -->
            <div class="metro-line line-1">
              <div class="line-info">
                <span class="line-number">1</span>
                <span class="line-name">1号线</span>
              </div>
              <div class="line-stations">
                <div class="station">一汽</div>
                <div class="station">工农广场</div>
                <div class="station">人民广场</div>
                <div class="station">工农大路</div>
                <div class="station">长春站</div>
                <div class="station">胜利公园</div>
                <div class="station">卫星广场</div>
                <div class="station">三马路</div>
                <div class="station">吉林大路</div>
                <div class="station">长春大街</div>
                <div class="station">红咀子</div>
              </div>
            </div>
            
            <!-- 2号线 -->
            <div class="metro-line line-2">
              <div class="line-info">
                <span class="line-number">2</span>
                <span class="line-name">2号线</span>
              </div>
              <div class="line-stations">
                <div class="station">会展中心</div>
                <div class="station">青年路</div>
                <div class="station">南关</div>
                <div class="station">文化广场</div>
                <div class="station">东环城路</div>
                <div class="station">解放大路</div>
                <div class="station">西湖</div>
              </div>
            </div>
            
            <!-- 5号线 -->
            <div class="metro-line line-5 highlighted">
              <div class="line-info">
                <span class="line-number">5</span>
                <span class="line-name">5号线</span>
              </div>
              <div class="line-stations">
                <div class="station">西南枢纽</div>
                <div class="station chaoqiang highlighted">超强街</div>
                <div class="station">越达路</div>
                <div class="station">安新路</div>
                <div class="station">硅谷广场</div>
                <div class="station">工农大路</div>
                <div class="station transfer">人民广场</div>
                <div class="station">大经路</div>
                <div class="station">东大街</div>
              </div>
            </div>
          </div>
          
          <!-- 换乘点标识 -->
          <div class="transfer-points">
            <div class="transfer-point">
              <span class="transfer-icon">⊕</span>
              <span>人民广场 (1号线⟷5号线)</span>
            </div>
          </div>
        </div>
      </div>


      <!-- 分组题目区域 -->
      <div class="group-question-section">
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
            
            <!-- 题目视频 -->
            <div class="question-video-section" v-if="currentQuestionData.video">
              <div class="video-container">
                <video 
                  controls 
                  width="100%" 
                  height="300"
                  preload="metadata"
                  class="question-video"
                >
                  <source :src="`/${currentQuestionData.video}`" type="video/mp4">
                  您的浏览器不支持视频播放。
                </video>
                <p class="video-caption">{{ currentQuestionData.title }}演示视频</p>
              </div>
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

            <!-- 答案展示 -->
            <div v-if="isCompleted" class="answer-display">
              <h4>正确答案解析：</h4>
              <div class="correct-answer">
                <p><strong>正确答案：</strong> {{ currentQuestionData.correctAnswer }}</p>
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
    </div>

    <!-- 右侧：问题分析 -->
    <div class="analysis-section">
        <!-- 分数显示区域 -->
        <div v-if="allQuestionsCompleted" class="score-section">
          <ScoreDisplay 
            :currentScore="totalScore" 
            :totalScore="maxScore" 
          />
          <el-progress 
            :percentage="Math.round((totalScore / maxScore) * 100)" 
            :stroke-width="10"
            :color="scoreColor"
          />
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
import { changchunLine5Stations, logicStructureOptions } from '@/data/subwayStations'
import { useUserStore } from '@/store/useUserStore'
import { questionApi } from '@/api'
import InteractiveGraph from '@/components/InteractiveGraph.vue'
import ScoreDisplay from '@/components/ScoreDisplay.vue'

console.log('Stage3.vue: 组件初始化')

const userStore = useUserStore()
const currentGroup = computed(() => userStore.userGroup)

// 题目数据
const questionData = {
  1: {
    title: "地铁线路关系定义",
    description: "在地铁导航中查询长春地铁已开通了哪些线路，如何定义线路之间的关系？",
    question: "导航需求一：在地铁导航中查询长春地铁已开通了哪些线路，如何定义线路之间的关系？",
    video: "集合视频.mp4",
    image: "stage4-1.png",
    options: [
      { value: "A 集合", label: "A 集合" },
      { value: "B 线性", label: "B 线性" },
      { value: "C 树形", label: "C 树形" },
      { value: "D 图形", label: "D 图形" }
    ],
    correctAnswer: "A 集合",
    explanation: "集合结构最适合表示地铁线路之间的关系，因为各条线路之间是独立的、无重复的，且不需要保持特定顺序。"
  },
  2: {
    title: "整条线路站点管理",
    description: "在导航中查询整条线路的所有站点，需要怎样管理站点数据？",
    question: "导航需求一：在导航中查询整条线路的所有站点，需要怎样管理站点数据？",
    video: "查询整条线路视频.mp4",
    image: "stage4-1.png",
    options: [
      { value: "A 集合", label: "A 集合" },
      { value: "B 线性", label: "B 线性" },
      { value: "C 树形", label: "C 树形" },
      { value: "D 图形", label: "D 图形" }
    ],
    correctAnswer: "B 线性",
    explanation: "线性结构最适合管理整条线路的站点数据，因为地铁线路是顺序排列的，站点之间有明确的前后关系。"
  },
  3: {
    title: "地域划分数据管理",
    description: "在导航中先查询省份，然后在该省份中选择具体的城市，再由城市选择乡镇等导航功能，需要怎样管理地域划分的数据？",
    question: "导航需求二：在导航中先查询省份，然后在该省份中选择具体的城市，再由城市选择乡镇等导航功能，需要怎样管理地域划分的数据？",
    video: "树形结构视频.mp4",
    image: "stage4-1.png",
    options: [
      { value: "A 集合", label: "A 集合" },
      { value: "B 线性", label: "B 线性" },
      { value: "C 树形", label: "C 树形" },
      { value: "D 图形", label: "D 图形" }
    ],
    correctAnswer: "C 树形",
    explanation: "树形结构最适合管理地域划分数据，因为省份-城市-乡镇之间是分层的包含关系，形成典型的树形层级结构。"
  },
  4: {
    title: "可行路线数据管理",
    description: "在导航中查询两个已知站点的可行路线，需要怎样管理站点和路线数据？",
    question: "导航需求三：在导航中查询两个已知站点的可行路线，需要怎样管理站点和路线数据？",
    video: "可行路线视频.mp4",
    image: "stage4-1.png",
    options: [
      { value: "A 集合", label: "A 集合" },
      { value: "B 线性", label: "B 线性" },
      { value: "C 树形", label: "C 树形" },
      { value: "D 图形", label: "D 图形" }
    ],
    correctAnswer: "D 图形",
    explanation: "图形结构最适合管理站点和路线数据，因为站点之间存在复杂的连接关系，可能有多条路径到达目标站点。"
  }
}

// 响应式数据
const submitting = ref(false)
const selectedOption = ref('')
const isCompleted = ref(false)
const currentScore = ref(0)
const structureAnswer = ref('')
const allQuestionsCompleted = ref(false)
const totalScore = ref(0)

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


// 结构类型选择
const structureOptions = logicStructureOptions
const correctStructureAnswer = 'graph'
const structureBaseScore = 10
const maxScore = 20 // 总分：10（主题目）+ 10（结构问题）

// 计算属性
const currentQuestionData = computed(() => {
  const group = currentGroup.value || 1
  return questionData[group] || questionData[1]
})

const currentQuestion = computed(() => ({
  id: `stage3_group${currentGroup.value}`,
  title: `阶段三：路线管理 - ${currentQuestionData.value.title}`,
  description: currentQuestionData.value.description,
  group: currentGroup.value,
  stage: 3,
  needTeacherCheck: true,
  baseScore: 10,
  answer: selectedOption.value,
  questionType: 'navigation_structure'
}))

const getSelectedOptionLabel = () => {
  if (!selectedOption.value) return ''
  const option = currentQuestionData.value.options.find(opt => opt.value === selectedOption.value)
  return option ? option.label : selectedOption.value
}

// 计算已回答问题数量（包括结构问题）
const answeredQuestionsCount = computed(() => {
  const mainQuestionAnswered = selectedOption.value !== '' ? 1 : 0
  const structureAnswered = structureAnswer.value !== '' ? 1 : 0
  return mainQuestionAnswered + structureAnswered
})

// 检查所有答案是否完成
const allAnswersComplete = computed(() => {
  return selectedOption.value !== '' && structureAnswer.value !== ''
})

// 答题进度百分比
const answerProgressPercentage = computed(() => {
  const total = 2 // 主题目 + 结构问题
  return Math.round((answeredQuestionsCount.value / total) * 100)
})

// 所有任务完成（包括提交）
const allCompleted = computed(() => {
  return allQuestionsCompleted.value
})

const completionPercentage = computed(() => {
  return allQuestionsCompleted.value ? 100 : answerProgressPercentage.value
})

const progressColor = computed(() => {
  const percentage = completionPercentage.value
  if (percentage === 100) return '#67c23a'
  if (percentage >= 50) return '#e6a23c'
  return '#f56c6c'
})

// 分数相关计算属性
const scoreColor = computed(() => {
  const percentage = Math.round((totalScore.value / maxScore) * 100)
  if (percentage >= 80) return '#67c23a'
  if (percentage >= 60) return '#e6a23c'
  return '#f56c6c'
})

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

const getOptionLabel = (options, value) => {
  const option = options.find(opt => opt.value === value)
  return option ? option.label : value
}

const getStructureLabel = (value) => {
  const option = structureOptions.find(opt => opt.value === value)
  return option ? option.label : value
}

const handleAnswerChange = (questionId) => {
  console.log('答案变化:', questionId)
}

const handleStructureAnswerChange = () => {
  console.log('结构答案变化:', structureAnswer.value)
}

// 单独提交分组题目答案
const submitSingleAnswer = async () => {
  if (!selectedOption.value) {
    ElMessage.warning('请选择一个答案')
    return
  }

  submitting.value = true
  
  try {
    // 计算得分
    const isCorrect = selectedOption.value === currentQuestionData.value.correctAnswer
    const score = isCorrect ? 10 : 0
    currentScore.value = score

    if (isCorrect) {
      import('@/api/confetti').then(({ celebtrate }) => {
        celebtrate()
      })
    }

    // 准备答案数据
    const answerData = {
      question: currentQuestionData.value.question,
      selectedOption: selectedOption.value,
      isCorrect: isCorrect,
      score: score,
      correctAnswer: currentQuestionData.value.correctAnswer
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

// 统一提交所有答案
const submitAllAnswers = async () => {
  if (!allAnswersComplete.value) {
    ElMessage.warning('请完成所有问题后再提交')
    return
  }

  submitting.value = true
  
  try {
    // 计算每个问题的得分
    let currentTotalScore = 0
    const answerDetails = []

    // 处理主题目
    const isMainCorrect = selectedOption.value === currentQuestionData.value.correctAnswer
    const mainScore = isMainCorrect ? 10 : 0
    currentTotalScore += mainScore
    currentScore.value = mainScore
    isCompleted.value = true
    
    answerDetails.push({
      questionId: 'main_question',
      title: currentQuestionData.value.title,
      question: currentQuestionData.value.question,
      selectedAnswer: selectedOption.value,
      correctAnswer: currentQuestionData.value.correctAnswer,
      isCorrect: isMainCorrect,
      baseScore: 10,
      actualScore: mainScore
    })

    // 处理结构类型问题
    const isStructureCorrect = structureAnswer.value === correctStructureAnswer
    const structureScore = isStructureCorrect ? structureBaseScore : 0
    currentTotalScore += structureScore
    
    answerDetails.push({
      questionId: 'structure',
      title: '数据结构类型分析',
      selectedAnswer: structureAnswer.value,
      correctAnswer: correctStructureAnswer,
      isCorrect: isStructureCorrect,
      baseScore: structureBaseScore,
      actualScore: structureScore
    })

    // 保存总分
    totalScore.value = currentTotalScore

    // 准备提交数据
    const submissionData = {
      id: `stage3_group${currentGroup.value}`,
      title: `阶段三：路线管理 - ${currentQuestionData.value.title}`,
      description: currentQuestionData.value.description,
      group: userStore.userGroup,
      stage: 3,
      needTeacherCheck: true,
      baseScore: currentTotalScore,
      isReviewed: true,
      questionType: 'route_management_comprehensive',
      answer: JSON.stringify(answerDetails)
    }

    // 使用API模块提交到后台
    const response = await questionApi.createQuestion(submissionData)
    
    console.log('提交的所有答案:', answerDetails)
    console.log('总分:', currentTotalScore)
    console.log('提交响应:', response)
    
    if (response) {
      // 标记所有问题为已完成
      allQuestionsCompleted.value = true
      
      // 庆祝动画
      if (currentTotalScore === maxScore) {
        // 导入庆祝函数并调用
        import('@/api/confetti').then(({ celebtrate }) => {
          celebtrate()
        })
      }
      
      ElMessage.success(`提交成功！总得分：${currentTotalScore}/${maxScore}分`)
      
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



// 键盘事件处理
const handleKeydown = (event) => {
  if (event.key === 'Escape' && showImageModal.value) {
    closeImageModal()
  }
}

onMounted(() => {
  console.log('Stage3.vue: 组件已挂载')
  console.log('当前用户组:', currentGroup.value)
  console.log('当前题目数据:', currentQuestionData.value)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.stage3-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

/* 探究问题区域 */
.exploration-section {
  margin-bottom: 30px;
}

.exploration-card {
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 25px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
}

.exploration-title {
  color: #2c3e50;
  font-size: 22px;
  margin-bottom: 15px;
  font-weight: 600;
  text-align: center;
}

.exploration-content {
  line-height: 1.6;
}

.exploration-question {
  color: #34495e;
  font-size: 18px;
  margin-bottom: 25px;
  padding: 15px;
  background: #f8f9fa;
  border-left: 4px solid #3498db;
  border-radius: 6px;
  text-align: center;
  font-weight: 500;
}

.navigation-needs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.navigation-need {
  border: 1px solid #e1e8ed;
  border-radius: 8px;
  padding: 20px;
  background: #fafbfc;
}

.navigation-need h4 {
  color: #2c3e50;
  font-size: 16px;
  margin-bottom: 10px;
  font-weight: 600;
}

.need-description {
  color: #5a6c7d;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 15px;
}

.video-section {
  margin-top: 15px;
}

.navigation-video {
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.video-caption {
  text-align: center;
  color: #7f8c8d;
  font-size: 12px;
  margin-top: 8px;
  font-style: italic;
}

.analysis-prompt {
  margin-top: 25px;
  padding: 15px;
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 6px;
  text-align: center;
}

.analysis-prompt p {
  color: #856404;
  font-size: 16px;
  margin: 0;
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
  max-width: 900px;
  margin: 0 auto;
}

.main-content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
  margin-bottom: 30px;
}

/* 左侧地图区域 */
.map-section {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.map-section h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  text-align: center;
}

.metro-map {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
}

.metro-lines {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.metro-line {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.line-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.line-number {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 12px;
}

.line-1 .line-number {
  background: #e74c3c;
}

.line-2 .line-number {
  background: #3498db;
}

.line-5 .line-number {
  background: #9b59b6;
}

.line-name {
  font-weight: 500;
  color: #2c3e50;
}

.line-stations {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-left: 32px;
}

.station {
  padding: 4px 8px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 12px;
  color: #5a6c7d;
}

.station.highlighted {
  background: #e7f4ff;
  border-color: #409eff;
  color: #409eff;
  font-weight: 500;
}

.station.chaoqiang {
  background: #fff2e6;
  border-color: #e6a23c;
  color: #e6a23c;
  font-weight: bold;
}

.station.transfer {
  background: #f0f9ff;
  border-color: #67c23a;
  color: #67c23a;
  font-weight: bold;
}

.transfer-points {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #ddd;
}

.transfer-point {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #67c23a;
}

.transfer-icon {
  font-weight: bold;
}

/* 右侧分析区域 */
.analysis-section {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.analysis-section h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  text-align: center;
}

.questions-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.question-item {
  border: 2px solid #e1e8ed;
  border-radius: 8px;
  padding: 15px;
  transition: all 0.3s ease;
}

.question-item.completed {
  border-color: #67c23a;
  background: #f0f9ff;
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.question-header h4 {
  margin: 0;
  color: #2c3e50;
  font-size: 16px;
}

.question-text {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 15px;
}

.options {
  margin-bottom: 15px;
}

.option-radio {
  display: block;
  margin-bottom: 8px;
  line-height: 1.4;
}

.submit-section {
  text-align: center;
}

/* 统一提交按钮区域 */
.unified-submit-section {
  margin-top: 30px;
  padding: 20px;
  background: #f0f7ff;
  border-radius: 12px;
  border: 2px solid #409eff;
  text-align: center;
}

.submit-info {
  margin-bottom: 20px;
}

.submit-info p {
  color: #2c3e50;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 10px;
}

.progress-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
}

.progress-info span {
  color: #5a6c7d;
  font-size: 14px;
}

.unified-submit-section .el-progress {
  width: 300px;
}

.unified-submit-section .el-button {
  padding: 12px 30px;
  font-size: 16px;
  font-weight: 600;
}

/* 分数显示区域 */
.score-section {
  margin-top: 30px;
  padding: 20px;
  background: #f0f9ff;
  border-radius: 12px;
  border: 2px solid #67c23a;
  text-align: center;
}

.score-display h4 {
  color: #2c3e50;
  font-size: 20px;
  margin-bottom: 15px;
  font-weight: 600;
}

.score-section .el-progress {
  width: 300px;
  margin: 0 auto;
}

.answer-explanation {
  margin-top: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 6px;
  border-left: 4px solid #67c23a;
}

.correct-answer {
  margin-bottom: 10px;
}

.user-answer {
  font-size: 12px;
  color: #f56c6c;
  margin-left: 8px;
}

.explanation p {
  color: #5a6c7d;
  line-height: 1.6;
  margin: 0;
}

/* 最终问题 */
.final-question {
  margin-top: 20px;
}

.structure-question {
  border: 2px solid #409eff;
  border-radius: 12px;
  padding: 20px;
  background: #f0f7ff;
}

.structure-question h3 {
  color: #2c3e50;
  margin-bottom: 15px;
  text-align: center;
}

.structure-options {
  margin-bottom: 20px;
}

.structure-radio {
  display: block;
  margin-bottom: 10px;
}

.structure-analysis {
  margin-top: 20px;
  padding: 20px;
  background: white;
  border-radius: 8px;
}

.correct-structure {
  margin-bottom: 15px;
}

.structure-explanation h4 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.logic-diagram {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
}

.diagram-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.structure-type h5 {
  color: #2c3e50;
  margin-bottom: 15px;
  text-align: center;
}

.graph-representation {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.nodes {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
}

.node {
  padding: 8px 12px;
  background: #409eff;
  color: white;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
}

.transfer-node {
  background: #67c23a;
}

.edges {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: center;
}

.edge {
  padding: 4px 8px;
  background: #e6a23c;
  color: white;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 500;
}

.explanation-text {
  color: #5a6c7d;
  line-height: 1.6;
}

.explanation-text ul {
  margin-top: 10px;
}

/* 总结区域 */
.summary-section {
  margin-top: 30px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
}

.summary-section h3 {
  color: #2c3e50;
  margin-bottom: 20px;
  text-align: center;
}

.summary-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
}

.summary-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
}

.summary-card h4 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.summary-card p {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 10px;
}

.summary-card ul {
  color: #5a6c7d;
  line-height: 1.6;
}

.completion-stats {
  background: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.completion-stats h4 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.completion-stats p {
  color: #67c23a;
  font-weight: 500;
  margin-top: 10px;
}

/* 响应式调整 */
@media (max-width: 1024px) {
  .main-content {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .summary-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .exploration-title {
    font-size: 18px;
  }
  
  .exploration-question {
    font-size: 16px;
    padding: 12px;
  }
  
  .navigation-needs {
    grid-template-columns: 1fr;
  }
  
  .navigation-need {
    padding: 15px;
  }
  
  .navigation-need h4 {
    font-size: 14px;
  }
  
  .need-description {
    font-size: 13px;
  }
  
  .analysis-prompt p {
    font-size: 14px;
  }
  
  .line-stations {
    padding-left: 16px;
  }
  
  .nodes {
    flex-direction: column;
  }
  
  .graph-representation {
    align-items: stretch;
  }
  
  .unified-submit-section .el-progress {
    width: 250px;
  }
  
  .score-section .el-progress {
    width: 250px;
  }
  
  .unified-submit-section .el-button {
    padding: 10px 20px;
    font-size: 14px;
  }
}

/* 交互式图部分样式 */
.interactive-section {
  margin: 30px 0;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  border-left: 4px solid #409eff;
}

.interactive-section h3 {
  color: #2c3e50;
  margin-bottom: 10px;
}

.section-description {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 20px;
  font-size: 16px;
}

/* 分组题目区域样式 */
.group-question-section {
  margin: 30px 0;
  padding: 20px;
  background: white;
  border-radius: 12px;
  /* box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1); */
}

/* 媒体区域左右布局 */
.media-section {
  margin: 30px 0;
  display: flex;
  gap: 20px;
  align-items: stretch;
}

.video-section {
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
}

.image-section {
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
}

.group-question-section .question-card {
  /* border: 2px solid #e1e8ed; */
  border-radius: 12px;
  padding: 20px;
  background: white;
}

.group-question-section .question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.group-question-section .question-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 18px;
}

.group-question-section .question-text {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 20px;
}

/* 视频容器样式 */
.video-container {
  background: #f5f5f5;
  border-radius: 12px;
  padding: 15px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 350px;
}

.question-video {
  border-radius: 8px;
  max-width: 100%;
  max-height: 300px;
  width: auto;
  height: auto;
}

.video-caption {
  text-align: center;
  color: #7f8c8d;
  font-size: 14px;
  margin-top: 10px;
  font-style: italic;
}

/* 图片容器样式 */
.image-container {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  background: white;
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 350px;
  width: fit-content;
  margin: 0 auto;
}

.question-image {
  max-width: 100%;
  max-height: 300px;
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

.options-section {
  margin: 20px 0;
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
  padding: 15px;
  border: 2px solid #e1e8ed;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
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
  
  .media-section {
    flex-direction: column;
    gap: 20px;
  }
  
  .video-container {
    padding: 10px;
    min-height: 250px;
  }
  
  .image-container {
    padding: 10px;
    min-height: 250px;
  }
  
  .question-video {
    max-height: 200px;
  }
  
  .question-image {
    max-height: 200px;
  }
}
</style>

