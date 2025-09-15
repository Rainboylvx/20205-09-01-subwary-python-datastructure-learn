<template>
  <Layout>
    <template #header>
      <div class="header-section">
        <h1 class="header-title">实践任务一：站点建立</h1>
        <p class="header-description">
          以'硅谷大街站'为例，我们需要告诉计算机关于这个站点的哪些信息？（忽略外观、颜色等）哪些是计算机导航时必需的核心信息？用何种数据类型来表示这些属性呢？
        </p>
      </div>
    </template>
    <!-- 左侧：Cytoscape.js 图形区域 -->
    <template #graph>
      <div class="graph-section">
        <h3 class="graph-title">{{ currentGroupData.lineName }}站点图</h3>
        <div class="cytoscape-container" ref="cytoscapeContainer"></div>
        <div class="graph-info">
          <p class="line-description">路线形状：{{ currentGroupData.lineShape }}</p>
          <div class="stations-list">
            <span v-for="(station, index) in currentGroupData.stations" :key="index" class="station-tag">
              {{ station }}
            </span>
          </div>
        </div>
      </div>
    </template>

    <!-- 右侧：题目内容区域 -->
    <template #content>
      <div class="content-section">
        <!-- 标题区域 -->
        <div class="stage-header">
          <h1 class="stage-title">实践任务一：站点建立</h1>
          <p class="stage-description">
            以'硅谷大街站'为例，我们需要告诉计算机关于这个站点的哪些信息？（忽略外观、颜色等）哪些是计算机导航时必需的核心信息？用何种数据类型来表示这些属性呢？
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
              <source src="/stage1.mp4" type="video/mp4">
              您的浏览器不支持视频播放。
            </source>
            </video>
          </div>
        </div>

        <!-- 题目区域 -->
        <div class="questions-section">
          <div class="questions-header">
            <h3>💡 数据类型选择题</h3>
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
              
              <p class="question-text">{{ question.question }}</p>
              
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

console.log('Stage1.vue: 组件初始化')

const userStore = useUserStore()
const cytoscapeContainer = ref(null)
let cy = null

// 响应式数据
const submitting = ref(false)
const isCompleted = ref(false)
const totalScore = ref(0)
const maxScore = 40 // 每组4道题，每题10分

// 答案数据
const answers = reactive({
  q1: '',
  q2: '',
  q3: '',
  q4: ''
})

// 四个组的题目数据
const groupsData = {
  1: {
    lineName: '5号线',
    lineShape: '/ 向左倾斜的一条直线',
    stations: ['超强街', '硅谷广场', '电台街', '人民广场'],
    questions: [
      {
        id: 'q1',
        title: '站点名数据类型',
        question: '为5号线"超强街"建立数字站点，在计算机内存储时，站点名"超强街"可以选择（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'C',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        id: 'q2',
        title: '距离数据类型',
        question: '为5号线"硅谷广场"建立数字站点，在计算机内存储时，距离下一站的距离5.8（KM）可以使用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'B',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        id: 'q3',
        title: 'ID编号数据类型',
        question: '为5号线"电台街"建立数字站点，在计算机内存储时，站点ID编号103可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'A',
        explanation: 'ID编号是整数，应该使用整型存储'
      },
      {
        id: 'q4',
        title: '换乘站数据类型',
        question: '为5号线"人民广场"建立数字站点，在计算机内存储时，是否为换乘站"是"或"否"可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'D',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      }
    ]
  },
  2: {
    lineName: '1号线',
    lineShape: '| 垂直直线',
    stations: ['人民广场', '卫星广场', '市政府', '华庆路'],
    questions: [
      {
        id: 'q1',
        title: '站点名数据类型',
        question: '为1号线"人民广场"建立数字站点，在计算机内存储时，站点名"人民广场"可以选择（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'C',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        id: 'q2',
        title: '距离数据类型',
        question: '为1号线"卫星广场"建立数字站点，在计算机内存储时，距离下一站的距离4.2（KM）可以使用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'B',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        id: 'q3',
        title: 'ID编号数据类型',
        question: '为1号线"市政府"建立数字站点，在计算机内存储时，站点ID编号105可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'A',
        explanation: 'ID编号是整数，应该使用整型存储'
      },
      {
        id: 'q4',
        title: '换乘站数据类型',
        question: '为1号线"华庆路"建立数字站点，在计算机内存储时，是否为换乘站"是"或"否"可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'D',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      }
    ]
  },
  3: {
    lineName: '3号线',
    lineShape: '-- 水平直线',
    stations: ['电台街', '卫星广场', '职业学校', '长影世纪城'],
    questions: [
      {
        id: 'q1',
        title: '站点名数据类型',
        question: '为3号线"电台街"建立数字站点，在计算机内存储时，站点名"电台街"可以选择（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'C',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        id: 'q2',
        title: '距离数据类型',
        question: '为3号线"卫星广场"建立数字站点，在计算机内存储时，距离下一站的距离2.7（KM）可以使用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'B',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        id: 'q3',
        title: 'ID编号数据类型',
        question: '为3号线"职业学院"建立数字站点，在计算机内存储时，站点ID编号108可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'A',
        explanation: 'ID编号是整数，应该使用整型存储'
      },
      {
        id: 'q4',
        title: '换乘站数据类型',
        question: '为3号线"长影世纪城"建立数字站点，在计算机内存储时，是否为换乘站"是"或"否"可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'D',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
      }
    ]
  },
  4: {
    lineName: '6号线',
    lineShape: '-- 水平直线',
    stations: ['硅谷广场', '华庆路', '福祉大路', '长影世纪城'],
    questions: [
      {
        id: 'q1',
        title: '站点名数据类型',
        question: '为6号线"硅谷广场"建立数字站点，在计算机内存储时，站点名"硅谷广场"可以选择（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'C',
        explanation: '站点名是文本信息，应该使用字符串类型存储'
      },
      {
        id: 'q2',
        title: '距离数据类型',
        question: '为6号线"华庆路"建立数字站点，在计算机内存储时，距离下一站的距离3.1（KM）可以使用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'B',
        explanation: '距离通常包含小数，应该使用浮点型存储'
      },
      {
        id: 'q3',
        title: 'ID编号数据类型',
        question: '为6号线"福祉大路"建立数字站点，在计算机内存储时，站点ID编号109可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'A',
        explanation: 'ID编号是整数，应该使用整型存储'
      },
      {
        id: 'q4',
        title: '换乘站数据类型',
        question: '为6号线"长影世纪城"建立数字站点，在计算机内存储时，是否为换乘站"是"或"否"可以用（）类型表述。',
        options: [
          { value: 'A', label: 'A 整型int' },
          { value: 'B', label: 'B 浮点型float' },
          { value: 'C', label: 'C 字符串型string' },
          { value: 'D', label: 'D 布尔型bool' },
          { value: 'E', label: 'E 空值None' }
        ],
        correctAnswer: 'D',
        explanation: '是否为换乘站只有真假两种状态，应该使用布尔型'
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
  if (percentage >= 75) return '#e6a23c'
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

  const group = userStore.userGroup || 1
  const groupData = currentGroupData.value

  // 根据组别创建不同的布局和数据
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

  // 根据组别设置不同的布局
  let layoutOptions = { name: 'preset' }
  
  if (group === 1) {
    // 组1: 向左倾斜的直线
    layoutOptions = {
      name: 'preset',
      positions: stations.reduce((pos, station, index) => {
        pos[`station-${index}`] = { x: 100 + index * 80, y: 50 + index * 60 }
        return pos
      }, {})
    }
  } else if (group === 2) {
    // 组2: 垂直直线
    layoutOptions = {
      name: 'preset',
      positions: stations.reduce((pos, station, index) => {
        pos[`station-${index}`] = { x: 200, y: 50 + index * 80 }
        return pos
      }, {})
    }
  } else if (group === 3 || group === 4) {
    // 组3、4: 水平直线
    layoutOptions = {
      name: 'preset',
      positions: stations.reduce((pos, station, index) => {
        pos[`station-${index}`] = { x: 50 + index * 100, y: 200 }
        return pos
      }, {})
    }
  }

  cy = cytoscape({
    container: cytoscapeContainer.value,
    elements: elements,
    style: [
      {
        selector: 'node[type="station"]',
        style: {
          'background-color': '#409eff',
          'label': 'data(label)',
          'text-valign': 'center',
          'text-halign': 'center',
          'color': '#fff',
          'font-size': '12px',
          'font-weight': 'bold',
          'width': '60px',
          'height': '30px',
          'shape': 'round-rectangle',
          'border-width': '2px',
          'border-color': '#2c3e50',
          'text-wrap': 'wrap',
          'text-max-width': '50px'
        }
      },
      {
        selector: 'edge',
        style: {
          'width': 3,
          'line-color': '#67c23a',
          'target-arrow-color': '#67c23a',
          'target-arrow-shape': 'triangle',
          'curve-style': 'straight'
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
      id: `stage1_group${userStore.userGroup}`,
      title: `实践任务一：站点建立 - ${currentGroupData.value.lineName}`,
      description: `${currentGroupData.value.lineName}站点数据类型选择`,
      group: userStore.userGroup,
      stage: 1,
      needTeacherCheck: false,
      isReviewed: true,
      baseScore: score,
      questionType: 'data_type_selection',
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
  console.log('Stage1.vue: 组件已挂载')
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

.graph-info {
  margin-top: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #409eff;
}

.line-description {
  color: #2c3e50;
  font-weight: 500;
  margin-bottom: 10px;
  font-size: 14px;
}

.stations-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.station-tag {
  padding: 4px 8px;
  background: #409eff;
  color: white;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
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

.question-text {
  color: #5a6c7d;
  line-height: 1.6;
  margin-bottom: 15px;
  font-size: 15px;
}

.options-section {
  margin-top: 15px;
}

.options-grid {
  display: grid;
  grid-template-columns: 1fr;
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
  
  .analysis-header {
    flex-wrap: wrap;
  }
  
  .stations-list {
    justify-content: center;
  }
}
</style>