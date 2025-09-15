<template>
  <Layout>
    <!-- 左侧：Cytoscape.js 动态演示区域 -->
    <template #graph>
      <div class="graph-section">
        <h3 class="graph-title">{{ currentGroupData.lineName }}动态路线演示</h3>
        <div class="cytoscape-container" ref="cytoscapeContainer"></div>
        <div class="animation-controls" v-if="isCompleted">
          <el-button 
            type="primary" 
            @click="playRouteAnimation"
            :loading="animationPlaying"
            :disabled="animationPlaying"
          >
            <i class="el-icon-video-play"></i>
            {{ animationPlaying ? '播放中...' : '播放路线动画' }}
          </el-button>
          <el-button 
            @click="resetAnimation" 
            :disabled="animationPlaying"
          >
            <i class="el-icon-refresh"></i>
            重置动画
          </el-button>
        </div>
        <div class="animation-info" v-if="animationPlaying">
          <p class="current-station">当前站点：<strong>{{ currentAnimationStation }}</strong></p>
          <el-progress 
            :percentage="animationProgress" 
            :stroke-width="8"
            color="#67c23a"
          />
        </div>
      </div>
    </template>

    <!-- 右侧：题目内容区域 -->
    <template #content>
      <div class="content-section">
        <!-- 标题区域 -->
        <div class="stage-header">
          <h1 class="stage-title">实践任务二：站点和线路管理</h1>
          <p class="stage-description">
            一个站点的特征属性可能包含站点名称，是否换乘站，距离下一站的距离，站点ID编号等多条数据，一条线路上有多个站点，经过上一步，我们已经全部用数据进行了描述，但数据管理分散，不方便。Python有没有一种方式，可以把一个事物的多个属性'打包'在一起管理？
          </p>
          <p class="group-info">当前小组：<strong>组{{ userStore.userGroup }}</strong> - {{ currentGroupData.lineName }}</p>
        </div>

        <!-- 微课视频区域 -->
        <div class="micro-course-section">
          <h4>📹 微课视频</h4>
          <div class="video-container">
            <video 
              controls 
              width="100%" 
              height="250"
              preload="metadata"
              class="micro-course-video"
            >
              <source src="/stage2.mp4" type="video/mp4">
              您的浏览器不支持视频播放。
            </video>
          </div>
        </div>

        <!-- 数据管理方式说明 -->
        <div class="data-types-section">
          <h4>📚 四种数据管理方式</h4>
          <div class="data-types-grid">
            <div class="data-type-card">
              <h5>📋 List</h5>
              <p>有序集合，适合顺序访问</p>
            </div>
            <div class="data-type-card">
              <h5>🔒 Tuple</h5>
              <p>不可变序列，适合固定数据</p>
            </div>
            <div class="data-type-card">
              <h5>🎯 Set</h5>
              <p>无序不重复集合，快速查找</p>
            </div>
            <div class="data-type-card">
              <h5>🗂️ Dictionary</h5>
              <p>键值对映射，直接访问</p>
            </div>
          </div>
        </div>

        <!-- 题目区域 -->
        <div class="questions-section">
          <div class="questions-header">
            <h3>💡 数据管理选择题</h3>
            <div class="progress-info">
              <span>进度：{{ answeredCount }}/{{ totalQuestions }}</span>
              <el-progress 
                :percentage="progressPercentage" 
                :stroke-width="8"
                :color="progressColor"
              />
            </div>
          </div>

          <div class="questions-list">
            <div 
              v-for="(question, index) in currentGroupData.questions" 
              :key="question.id"
              class="question-item"
              :class="{ 'completed': answers[question.id] !== '' }"
            >
              <div class="question-header">
                <h4>{{ index + 1 }}. {{ question.title }}</h4>
                <el-tag 
                  v-if="answers[question.id] !== ''"
                  type="success" 
                  size="small"
                >
                  已回答
                </el-tag>
              </div>
              
              <div class="question-content">
                <p class="question-text">{{ question.question }}</p>
                
                <!-- 示例数据展示 -->
                <div class="example-data" v-if="question.example">
                  <h5>📊 示例数据：</h5>
                  <div class="example-content">
                    <code>{{ question.example }}</code>
                  </div>
                </div>
              </div>
              
              <div class="options-section">
                <el-radio-group 
                  v-model="answers[question.id]" 
                  @change="handleAnswerChange(question.id)"
                  :disabled="isCompleted"
                >
                  <div class="options-grid">
                    <el-radio 
                      v-for="option in question.options" 
                      :key="option.value"
                      :label="option.value"
                      class="option-radio"
                    >
                      {{ option.label }}
                    </el-radio>
                  </div>
                </el-radio-group>
              </div>
            </div>
          </div>

          <!-- 提交按钮区域 -->
          <div class="submit-section" v-if="!isCompleted">
            <div class="submit-info">
              <p>请完成所有题目后提交答案</p>
              <el-progress 
                :percentage="progressPercentage" 
                :stroke-width="10"
                :color="progressColor"
              />
            </div>
            <el-button 
              type="primary" 
              size="large"
              @click="submitAnswers"
              :disabled="!allAnswersComplete"
              :loading="submitting"
              class="submit-btn"
            >
              <i class="el-icon-check"></i>
              提交答案
            </el-button>
          </div>

          <!-- 分数显示和答案解析 -->
          <div v-if="isCompleted" class="results-section">
            <ScoreDisplay 
              :currentScore="totalScore" 
              :totalScore="maxScore" 
            />
            
            <!-- 答案解析 -->
            <div class="answers-analysis">
              <h4>📊 答案解析</h4>
              <div class="analysis-list">
                <div 
                  v-for="(question, index) in currentGroupData.questions" 
                  :key="question.id"
                  class="analysis-item"
                >
                  <div class="analysis-header">
                    <span class="question-number">{{ index + 1 }}</span>
                    <span class="question-title">{{ question.title }}</span>
                    <el-tag 
                      :type="answers[question.id] === question.correctAnswer ? 'success' : 'danger'"
                      size="small"
                    >
                      {{ answers[question.id] === question.correctAnswer ? '正确' : '错误' }}
                    </el-tag>
                  </div>
                  
                  <div class="analysis-content">
                    <p><strong>正确答案：</strong>{{ question.correctAnswer }}</p>
                    <p><strong>您的答案：</strong>{{ answers[question.id] }}</p>
                    <p class="explanation">{{ question.explanation }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 动画提示 -->
            <div class="animation-prompt">
              <h4>🎬 路线动画演示</h4>
              <p>点击左侧的"播放路线动画"按钮，观看{{ currentGroupData.lineName }}从首站到终点站的逐个站点依次点亮并连成路线的动态演示效果！</p>
            </div>
          </div>
        </div>
      </div>
    </template>
  </Layout>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, reactive, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/useUserStore'
import { questionApi } from '@/api'
import { celebtrate } from '@/api/confetti'
import Layout from '@/components/Layout.vue'
import ScoreDisplay from '@/components/ScoreDisplay.vue'
import cytoscape from 'cytoscape'

console.log('Stage2.vue: 组件初始化')

const userStore = useUserStore()
const cytoscapeContainer = ref(null)
let cy = null

// 响应式数据
const submitting = ref(false)
const isCompleted = ref(false)
const totalScore = ref(0)
const maxScore = 20 // 每组2道题，每题10分

// 动画相关
const animationPlaying = ref(false)
const currentAnimationStation = ref('')
const animationProgress = ref(0)
const animatedStations = ref([])

// 答案数据
const answers = reactive({
  q1: '',
  q2: ''
})

// 四个组的题目数据
const groupsData = {
  1: {
    lineName: '5号线',
    stations: ['超强街', '硅谷广场', '电台街', '人民广场'],
    questions: [
      {
        id: 'q1',
        title: '站点管理',
        question: '"超强街"站有多条数据，name="超强街"，id_number=101，to_next_distance=2.2，is_transfer=False，如果我想将这些数据整合形成这个站点的综合数据，当我想查询这个站点的相关属性时，可以在这个数据集里找到对应的答案，如查找name关键词，就可以查询到"超强街"这个值，可以用哪种数据集管理方式？',
        example: 'name="超强街", id_number=101, to_next_distance=2.2, is_transfer=False',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'A',
        explanation: '字典（Dict）最适合存储站点的多个特征，因为它使用键值对的形式，可以通过特征名（如"name"、"id_number"）直接访问对应的值，结构清晰，便于管理和查找。'
      },
      {
        id: 'q2',
        title: '线路管理',
        question: '当一条线路上存在多个站点时，我想把这些站点按照首站到末站的既定顺序进行整理，如5号线按照"超强街、硅谷广场、电台街、人民广场"这样的顺序，可以选择什么数据集管理方式？',
        example: '["超强街", "硅谷广场", "电台街", "人民广场"]',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'B',
        explanation: '列表（List）最适合存储地铁线路的站点顺序，因为站点有明确的先后顺序关系，列表保持元素的插入顺序，支持按索引访问，便于表示从起点到终点的线性路径。'
      }
    ]
  },
  2: {
    lineName: '1号线',
    stations: ['人民广场', '卫星广场', '市政府', '华庆路'],
    questions: [
      {
        id: 'q1',
        title: '站点管理',
        question: '"人民广场"站有多条数据，name="人民广场"，id_number=104，to_next_distance=4.3，is_transfer=True，如果我想将这些数据整合形成这个站点的综合数据，当我想查询这个站点的相关属性时，可以在这个数据集里找到对应的答案，如查找name关键词，就可以查询到"人民广场"这个值，可以用哪种数据集管理方式？',
        example: 'name="人民广场", id_number=104, to_next_distance=4.3, is_transfer=True',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'A',
        explanation: '字典（Dict）最适合存储站点的多个特征，因为它使用键值对的形式，可以通过特征名（如"name"、"id_number"）直接访问对应的值，结构清晰，便于管理和查找。'
      },
      {
        id: 'q2',
        title: '线路管理',
        question: '当一条线路上存在多个站点时，我想把这些站点按照首站到末站的既定顺序进行整理，如1号线按照"人民广场、卫星广场、市政府、华庆路"这样的顺序，可以选择什么数据集管理方式？',
        example: '["人民广场", "卫星广场", "市政府", "华庆路"]',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'B',
        explanation: '列表（List）最适合存储地铁线路的站点顺序，因为站点有明确的先后顺序关系，列表保持元素的插入顺序，支持按索引访问，便于表示从起点到终点的线性路径。'
      }
    ]
  },
  3: {
    lineName: '3号线',
    stations: ['电台街', '卫星广场', '职业学院', '长影世纪城'],
    questions: [
      {
        id: 'q1',
        title: '站点管理',
        question: '"电台街"站有多条数据，name="电台街"，id_number=103，to_next_distance=3.7，is_transfer=True，如果我想将这些数据整合形成这个站点的综合数据，当我想查询这个站点的相关属性时，可以在这个数据集里找到对应的答案，如查找name关键词，就可以查询到"电台街"这个值，可以用哪种数据集管理方式？',
        example: 'name="电台街", id_number=103, to_next_distance=3.7, is_transfer=True',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'A',
        explanation: '字典（Dict）最适合存储站点的多个特征，因为它使用键值对的形式，可以通过特征名（如"name"、"id_number"）直接访问对应的值，结构清晰，便于管理和查找。'
      },
      {
        id: 'q2',
        title: '线路管理',
        question: '当一条线路上存在多个站点时，我想把这些站点按照首站到末站的既定顺序进行整理，如3号线按照"电台街、卫星广场、职业学院、长影世纪城"这样的顺序，可以选择什么数据集管理方式？',
        example: '["电台街", "卫星广场", "职业学院", "长影世纪城"]',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'B',
        explanation: '列表（List）最适合存储地铁线路的站点顺序，因为站点有明确的先后顺序关系，列表保持元素的插入顺序，支持按索引访问，便于表示从起点到终点的线性路径。'
      }
    ]
  },
  4: {
    lineName: '6号线',
    stations: ['硅谷广场', '华庆路', '福祉大路', '长影世纪城'],
    questions: [
      {
        id: 'q1',
        title: '站点管理',
        question: '"长影世纪城"站有多条数据，name="长影世纪城"，id_number=110，to_next_distance=3.4，is_transfer=True，如果我想将这些数据整合形成这个站点的综合数据，当我想查询这个站点的相关属性时，可以在这个数据集里找到对应的答案，如查找name关键词，就可以查询到"长影世纪城"这个值，可以用哪种数据集管理方式？',
        example: 'name="长影世纪城", id_number=110, to_next_distance=3.4, is_transfer=True',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'A',
        explanation: '字典（Dict）最适合存储站点的多个特征，因为它使用键值对的形式，可以通过特征名（如"name"、"id_number"）直接访问对应的值，结构清晰，便于管理和查找。'
      },
      {
        id: 'q2',
        title: '线路管理',
        question: '当一条线路上存在多个站点时，我想把这些站点按照首站到末站的既定顺序进行整理，如6号线按照"硅谷广场、华庆路、福祉大路、长影世纪城"这样的顺序，可以选择什么数据集管理方式？',
        example: '["硅谷广场", "华庆路", "福祉大路", "长影世纪城"]',
        options: [
          { value: 'A', label: 'A 字典' },
          { value: 'B', label: 'B 列表' },
          { value: 'C', label: 'C 元组' },
          { value: 'D', label: 'D 集合' }
        ],
        correctAnswer: 'B',
        explanation: '列表（List）最适合存储地铁线路的站点顺序，因为站点有明确的先后顺序关系，列表保持元素的插入顺序，支持按索引访问，便于表示从起点到终点的线性路径。'
      }
    ]
  }
}

// 计算属性
const currentGroupData = computed(() => {
  const group = userStore.userGroup || 1
  return groupsData[group] || groupsData[1]
})

const totalQuestions = computed(() => currentGroupData.value.questions.length)

const answeredCount = computed(() => {
  return Object.values(answers).filter(answer => answer !== '').length
})

const progressPercentage = computed(() => {
  return Math.round((answeredCount.value / totalQuestions.value) * 100)
})

const progressColor = computed(() => {
  const percentage = progressPercentage.value
  if (percentage === 100) return '#67c23a'
  if (percentage >= 50) return '#409eff'
  return '#f56c6c'
})

const allAnswersComplete = computed(() => {
  return answeredCount.value === totalQuestions.value
})

// 方法
const handleAnswerChange = (questionId) => {
  console.log(`问题 ${questionId} 答案变更为: ${answers[questionId]}`)
}

const initCytoscape = () => {
  if (!cytoscapeContainer.value) return

  const groupData = currentGroupData.value
  const elements = []
  const stations = groupData.stations

  // 创建节点
  stations.forEach((station, index) => {
    elements.push({
      data: { 
        id: `station-${index}`, 
        label: station,
        type: 'station'
      }
    })
  })

  // 创建边（连接相邻站点）
  for (let i = 0; i < stations.length - 1; i++) {
    elements.push({
      data: {
        id: `edge-${i}`,
        source: `station-${i}`,
        target: `station-${i + 1}`
      }
    })
  }

  // 水平布局
  const layoutOptions = {
    name: 'preset',
    positions: stations.reduce((pos, station, index) => {
      pos[`station-${index}`] = { x: 80 + index * 120, y: 150 }
      return pos
    }, {})
  }

  cy = cytoscape({
    container: cytoscapeContainer.value,
    elements: elements,
    style: [
      {
        selector: 'node[type="station"]',
        style: {
          'background-color': '#e1e8ed',
          'label': 'data(label)',
          'text-valign': 'center',
          'text-halign': 'center',
          'color': '#2c3e50',
          'font-size': '14px',
          'font-weight': 'bold',
          'width': '80px',
          'height': '40px',
          'shape': 'round-rectangle',
          'border-width': '3px',
          'border-color': '#bbb',
          'text-wrap': 'wrap',
          'text-max-width': '70px',
          'transition-property': 'background-color, border-color',
          'transition-duration': '0.5s'
        }
      },
      {
        selector: 'node.animated',
        style: {
          'background-color': '#67c23a',
          'border-color': '#409eff',
          'color': '#fff'
        }
      },
      {
        selector: 'node.current',
        style: {
          'background-color': '#409eff',
          'border-color': '#67c23a',
          'color': '#fff',
          'width': '90px',
          'height': '45px'
        }
      },
      {
        selector: 'edge',
        style: {
          'width': 4,
          'line-color': '#ddd',
          'target-arrow-color': '#ddd',
          'target-arrow-shape': 'triangle',
          'curve-style': 'straight',
          'transition-property': 'line-color, target-arrow-color',
          'transition-duration': '0.5s'
        }
      },
      {
        selector: 'edge.animated',
        style: {
          'line-color': '#67c23a',
          'target-arrow-color': '#67c23a'
        }
      }
    ],
    layout: layoutOptions,
    userZoomingEnabled: true,
    userPanningEnabled: true,
    boxSelectionEnabled: false
  })

  // 适配容器大小
  cy.fit()
  cy.center()
}

const playRouteAnimation = async () => {
  if (animationPlaying.value || !cy) return
  
  animationPlaying.value = true
  animatedStations.value = []
  animationProgress.value = 0
  
  // 重置所有样式
  cy.nodes().removeClass('animated current')
  cy.edges().removeClass('animated')
  
  const stations = currentGroupData.value.stations
  const totalStations = stations.length
  
  for (let i = 0; i < totalStations; i++) {
    const stationId = `station-${i}`
    const station = stations[i]
    
    // 设置当前站点
    currentAnimationStation.value = station
    
    // 高亮当前站点
    cy.getElementById(stationId).addClass('current')
    
    // 等待动画效果
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 将当前站点标记为已动画
    cy.getElementById(stationId).removeClass('current').addClass('animated')
    animatedStations.value.push(stationId)
    
    // 如果不是最后一个站点，高亮连接边
    if (i < totalStations - 1) {
      const edgeId = `edge-${i}`
      cy.getElementById(edgeId).addClass('animated')
      
      // 等待边的动画
      await new Promise(resolve => setTimeout(resolve, 500))
    }
    
    // 更新进度
    animationProgress.value = Math.round(((i + 1) / totalStations) * 100)
  }
  
  currentAnimationStation.value = '动画完成'
  animationPlaying.value = false
  
  ElMessage.success('路线演示完成！')
}

const resetAnimation = () => {
  if (!cy || animationPlaying.value) return
  
  // 重置所有样式
  cy.nodes().removeClass('animated current')
  cy.edges().removeClass('animated')
  
  animatedStations.value = []
  currentAnimationStation.value = ''
  animationProgress.value = 0
}

const submitAnswers = async () => {
  if (!allAnswersComplete.value) {
    ElMessage.warning('请完成所有题目后再提交')
    return
  }

  submitting.value = true
  
  try {
    // 计算得分
    let score = 0
    const results = []
    
    currentGroupData.value.questions.forEach(question => {
      const isCorrect = answers[question.id] === question.correctAnswer
      if (isCorrect) score += 10
      
      results.push({
        questionId: question.id,
        question: question.question,
        selectedAnswer: answers[question.id],
        correctAnswer: question.correctAnswer,
        isCorrect: isCorrect
      })
    })
    
    totalScore.value = score

    // 提交到后台
    const response = await questionApi.createQuestion({
      id: `stage2_group${userStore.userGroup}`,
      title: `实践任务二：站点和线路管理 - ${currentGroupData.value.lineName}`,
      description: `${currentGroupData.value.lineName}数据管理方式选择`,
      group: userStore.userGroup,
      stage: 2,
      needTeacherCheck: false,
      isReviewed: true,
      baseScore: score,
      questionType: 'data_management_selection',
      answer: JSON.stringify({
        answers: answers,
        results: results,
        totalScore: score,
        maxScore: maxScore
      })
    })

    if (response) {
      isCompleted.value = true
      
      if (score === maxScore) {
        celebtrate()
        ElMessage.success(`恭喜！全部答对，得分：${score}/${maxScore}分`)
      } else {
        ElMessage.success(`提交成功！得分：${score}/${maxScore}分`)
      }
    } else {
      throw new Error('提交失败')
    }
    
  } catch (error) {
    console.error('Submit error:', error)
    ElMessage.error('提交失败，请重试')
  } finally {
    submitting.value = false
  }
}

// 生命周期
onMounted(async () => {
  console.log('Stage2.vue: 组件已挂载')
  console.log('当前用户组:', userStore.userGroup)
  console.log('当前组数据:', currentGroupData.value)
  
  // 等待DOM更新后初始化Cytoscape
  await nextTick()
  initCytoscape()
})

onUnmounted(() => {
  if (cy) {
    cy.destroy()
  }
})
</script>

<style scoped>
.graph-section {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.graph-title {
  color: #2c3e50;
  font-size: 18px;
  margin-bottom: 15px;
  text-align: center;
  font-weight: 600;
}

.cytoscape-container {
  flex: 1;
  min-height: 300px;
  border: 2px solid #e1e8ed;
  border-radius: 8px;
  background: #fafafa;
}

.animation-controls {
  margin-top: 15px;
  text-align: center;
  display: flex;
  gap: 10px;
  justify-content: center;
}

.animation-info {
  margin-top: 15px;
  padding: 15px;
  background: #f0f9ff;
  border-radius: 8px;
  border-left: 4px solid #409eff;
}

.current-station {
  color: #2c3e50;
  font-size: 16px;
  margin-bottom: 10px;
  text-align: center;
}

.content-section {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.stage-header {
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 2px solid #f0f0f0;
}

.stage-title {
  color: #2c3e50;
  font-size: 24px;
  margin-bottom: 10px;
  font-weight: 600;
}

.stage-description {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 10px;
  font-size: 15px;
}

.group-info {
  color: #409eff;
  font-size: 14px;
  margin: 0;
}

.micro-course-section {
  margin-bottom: 25px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  border-left: 4px solid #67c23a;
}

.micro-course-section h4 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 16px;
  font-weight: 600;
}

.video-container {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.micro-course-video {
  border-radius: 8px;
  max-width: 100%;
  height: auto;
}

.data-types-section {
  margin-bottom: 25px;
  padding: 20px;
  background: #fff3cd;
  border-radius: 12px;
  border-left: 4px solid #e6a23c;
}

.data-types-section h4 {
  color: #2c3e50;
  margin-bottom: 15px;
  font-size: 16px;
  font-weight: 600;
}

.data-types-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.data-type-card {
  background: white;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #ffeaa7;
  transition: all 0.3s ease;
}

.data-type-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.data-type-card h5 {
  color: #e6a23c;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
}

.data-type-card p {
  color: #5a6c7d;
  margin: 0;
  font-size: 13px;
  line-height: 1.4;
}

.questions-section {
  flex: 1;
}

.questions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.questions-header h3 {
  color: #2c3e50;
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.progress-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.progress-info span {
  color: #5a6c7d;
  font-size: 14px;
  font-weight: 500;
}

.progress-info .el-progress {
  width: 200px;
}

.questions-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.question-item {
  border: 2px solid #e1e8ed;
  border-radius: 12px;
  padding: 20px;
  background: white;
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
  margin-bottom: 15px;
}

.question-header h4 {
  color: #2c3e50;
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.question-content {
  margin-bottom: 15px;
}

.question-text {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 15px;
  font-size: 15px;
}

.example-data {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  border-left: 4px solid #409eff;
  margin-bottom: 15px;
}

.example-data h5 {
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
}

.example-content {
  background: #2c3e50;
  padding: 10px;
  border-radius: 4px;
}

.example-content code {
  color: #67c23a;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.4;
}

.options-section {
  margin-top: 15px;
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
}

.option-radio {
  padding: 8px 0;
  line-height: 1.4;
}

.submit-section {
  text-align: center;
  padding: 30px 20px;
  background: #f0f7ff;
  border-radius: 12px;
  border: 2px solid #409eff;
  margin-bottom: 20px;
}

.submit-info {
  margin-bottom: 20px;
}

.submit-info p {
  color: #2c3e50;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 15px;
}

.submit-info .el-progress {
  width: 300px;
  margin: 0 auto;
}

.submit-btn {
  padding: 15px 40px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(64, 158, 255, 0.3);
}

.results-section {
  margin-top: 20px;
}

.answers-analysis {
  margin-top: 30px;
  padding: 25px;
  background: #f8f9fa;
  border-radius: 12px;
  border-left: 4px solid #67c23a;
}

.answers-analysis h4 {
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 18px;
  font-weight: 600;
}

.analysis-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.analysis-item {
  background: white;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
}

.analysis-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.question-number {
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
}

.question-title {
  flex: 1;
  color: #2c3e50;
  font-weight: 500;
}

.analysis-content p {
  margin: 5px 0;
  font-size: 14px;
  line-height: 1.5;
}

.analysis-content .explanation {
  color: #67c23a;
  font-style: italic;
  margin-top: 8px;
}

.animation-prompt {
  margin-top: 30px;
  padding: 20px;
  background: #fff2e6;
  border-radius: 12px;
  border-left: 4px solid #e6a23c;
}

.animation-prompt h4 {
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 16px;
  font-weight: 600;
}

.animation-prompt p {
  color: #5a6c7d;
  line-height: 1.6;
  margin: 0;
  font-size: 15px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .questions-header {
    flex-direction: column;
    align-items: stretch;
    gap: 15px;
  }
  
  .progress-info {
    align-items: stretch;
  }
  
  .progress-info .el-progress {
    width: 100%;
  }
  
  .submit-info .el-progress {
    width: 250px;
  }
  
  .options-grid {
    grid-template-columns: 1fr;
  }
  
  .data-types-grid {
    grid-template-columns: 1fr;
  }
  
  .animation-controls {
    flex-direction: column;
    align-items: center;
  }
}
</style>