<template>
  <div class="admin-container">
    <!-- 顶部控制栏 -->
    <div class="admin-header">
      <div class="header-left">
        <h1 class="admin-title">
          <i class="el-icon-operation"></i>
          地铁站设计 - 教师管理面板
        </h1>
        <div class="connection-status">
          <el-tag :type="isConnected ? 'success' : 'danger'" size="small">
            {{ isConnected ? '已连接' : '未连接' }}
          </el-tag>
        </div>
      </div>

      <!-- 阶段控制按钮组 -->
      <div class="stage-controls">
        <h3>阶段控制</h3>
        <div class="stage-buttons">
          <el-button v-for="stage in stages" :key="stage.value"
            :type="currentStage === stage.value ? 'primary' : 'default'" :loading="settingStage === stage.value"
            @click="setStage(stage.value)" size="large" class="stage-btn">
            {{ stage.label }}
          </el-button>
          <el-button @click="showRankingModal" :loading="refreshingUsers" size="small" type="success">
            <i class="el-icon-trophy"></i>
            显示排名
          </el-button>
          <!-- <el-button @click="() => showRanking = true" size="small" type="warning">
            测试模态框
          </el-button> -->
        </div>
        <div class="current-stage-info">
          <el-tag type="info" size="medium">
            当前阶段: {{ getCurrentStageLabel() }}
          </el-tag>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="admin-content">
      <!-- 左侧：地铁动画展示区域 -->
      <div class="left-panel white-panel" style="">
        <div class="subway-animation-section">
          <div class="animation-header">
            <h3>地铁网络动画展示</h3>
            <div class="animation-controls">
              <div class="animation-stage-indicator">
                <el-tag :type="getAnimationTagType()" size="medium">
                  {{ getAnimationDescription() }}
                </el-tag>
              </div>

            </div>
          </div>

          <!-- Swiper轮播组件 -->
          <div class="subway-swiper-container" style="">
            <swiper ref="subwaySwiper" :modules="swiperModules" :slides-per-view="1" :space-between="20" :loop="false"
              :allow-touch-move="false" :navigation="true" :pagination="{ clickable: true }" @swiper="onSwiperInit"
              @slide-change="onSlideChange" class="subway-swiper">

              <!-- 阶段一：文字提示 -->
              <swiper-slide class="subway-slide">
                <div class="slide-header">
                  <h4>阶段一：准备阶段：智慧交通路线探究</h4>
                  <p>空</p>

                </div>
                <div style="max-height: 100px;"></div>
              </swiper-slide>


              <!-- 阶段二：散点图 -->
              <swiper-slide class="subway-slide">
                <div class="slide-header">
                  <h4>阶段二：站点建立 - 散点图</h4>
                  <p>4个独立的地铁站点，展示数据类型概念</p>
                </div>
                <div ref="cytoscapeStage1" class="cytoscape-container stage1-container"></div>
              </swiper-slide>

              <!-- 阶段三：列表图 -->
              <swiper-slide class="subway-slide">
                <div class="slide-header">
                  <h4>阶段三：站点管理 - 线性列表</h4>
                  <p>4个站点连成一条线路，展示数据管理概念</p>
                </div>
                <div ref="cytoscapeStage2" class="cytoscape-container stage2-container"></div>
              </swiper-slide>

              <!-- 阶段四：网络图 -->
              <swiper-slide class="subway-slide">
                <div class="slide-header">
                  <h4>阶段四：路线管理 - 交互式网络图</h4>
                  <p>点击站点创建连线，点击连线删除，体验图数据结构的交互操作</p>
                </div>
                <div class="interactive-graph-wrapper" style="">
                  <InteractiveGraph />
                </div>
              </swiper-slide>

              <!-- 阶段五：网络图 -->
              <swiper-slide class="subway-slide">
                <div class="slide-header">
                  <h4>阶段五：数据建模过程总结</h4>
                  <p>请根据您在前面四个阶段的学习体验，总结从现实世界到计算机世界的数据建模过程。</p>
                </div>
                <div class="">
                  <p>🤔 请思考以下问题：</p>

  <p>从现实世界的交通问题到计算机中的数据表示，经历了哪些关键步骤？</p>
  <p>数据类型的选择依据是什么？如何从实际特征映射到计算机数据类型？</p>
  <p>不同的应用需求如何影响数据结构的选择？</p>
  <p>在整个数据建模过程中，哪些环节最为重要？为什么？</p>
                </div>
              </swiper-slide>
            </swiper>
          </div>
        </div>
      </div>

      <!-- 右侧：用户和答案管理 -->
      <div class="right-panel" style="">
        <!-- 上半部分：学生分组状态 -->
        <div class="top-section  white-panel" style="height:500px;">
          <div class="panel-header">
            <h3>学生分组状态(显示每组最高得分的三人)</h3>
            <el-button @click="refreshUsers" :loading="refreshingUsers" size="small">
              <i class="el-icon-refresh"></i>
              刷新
            </el-button>
          </div>

          <!-- 分组面板 -->
          <div class="groups-grid">
            <div v-for="group in groups" :key="group.id" class="group-panel"
              :class="{ 'active-group': selectedGroup === group.id }" @click="selectGroup(group.id)">
              <div class="group-header">
                <h4 style="writing-mode: vertical-rl;">{{ group.name }}</h4>
                <el-tag :type="getGroupTagType(group)" size="small">
                  {{ group.users.length }}人
                </el-tag>
                <el-tag :type="getGroupTagType(group)" size="small" class="total-score-tag">
                  总分: <span style="font-weight: bold; font-size: 1.1em; color: #409EFF">{{ group.totalScore }}</span> 分
                </el-tag>
              </div>

              <div class="group-users">
                <div v-for="user in getTopThreeUsers(group.users)" :key="user.id" class="user-item"
                  :class="{ 'online': user.isOnline, 'offline': !user.isOnline }" @click.stop="showUserDetail(user)">
                  <div class="user-avatar">

                    {{ user.avatar }}

                    <div class="user-status" :class="{ 'online': user.isOnline }"></div>
                  </div>
                  <div class="user-info">
                    <div class="user-name">{{ user.name }}</div>
                    <div class="user-score">{{ user.score || 0 }}分</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 下半部分：答案管理 -->
        <div class="bottom-section white-panel">
          <div class="panel-header">
            <h3>答案管理</h3>
            <div class="answer-filters">
              <el-select v-model="selectedAnswerGroup" placeholder="选择组别" size="small" style="width: 120px"
                @change="filterAnswers">
                <el-option label="全部" value="all"></el-option>
                <el-option v-for="group in groups" :key="group.id" :label="group.name" :value="group.id"></el-option>
              </el-select>

              <el-select v-model="selectedAnswerStage" placeholder="选择阶段" size="small" style="width: 120px"
                @change="filterAnswers">
                <el-option label="全部" value="all"></el-option>
                <el-option v-for="stage in stages" :key="stage.value" :label="stage.label"
                  :value="stage.value"></el-option>
              </el-select>

              <el-button @click="refreshAnswers" :loading="refreshingAnswers" size="small">
                <i class="el-icon-refresh"></i>
                刷新
              </el-button>
            </div>
          </div>

          <!-- 答案列表 -->
          <div class="answers-list">
            <div v-for="answer in filteredAnswers" :key="answer.id" class="answer-item"
              :class="{ 'pending': !answer.isReviewed, 'reviewed': answer.isReviewed }"
              @click="showAnswerDetail(answer)">
              <div class="answer-layout">
                <!-- 左侧用户信息区域 -->
                <div class="user-info-section">
                  <div class="user-avatar">
                    {{ answer.answeredBy.avatar }}
                  </div>
                  <div class="user-details">
                    <div class="user-name">{{ answer.answeredBy.name }}</div>

                  </div>
                </div>

                <!-- 右侧答案信息区域 -->
                <div class="answer-info-section">
                  <div class="answer-header">
                    <div class="answer-title">
                      <i class="el-icon-document"></i>
                      {{ answer.title }}
                    </div>
                    <div class="answer-status">
                      <el-tag :type="answer.isReviewed ? 'success' : 'warning'" size="small">
                        {{ answer.isReviewed ? '已审核' : '等待审核' }}
                      </el-tag>
                    </div>
                  </div>

                  <div class="answer-meta">
                    <span class="answer-time">
                      <i class="el-icon-time"></i>
                      {{ formatTime(answer.createdAt) }}
                    </span>
                    <span v-if="answer.isReviewed" class="answer-score">
                      <i class="el-icon-star-on"></i>
                      {{ answer.baseScore }}分
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 空状态 -->
            <div v-if="filteredAnswers.length === 0" class="empty-state">
              <el-empty description="暂无答案数据"></el-empty>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 答案详情Modal -->
    <el-dialog v-model="showAnswerModal" title="答案详情审核" width="60%" :close-on-click-modal="false">
      <div v-if="selectedAnswer" class="answer-detail">
        <!-- 答案基本信息 -->
        <div class="answer-info">
          <div class="info-row">
            <span class="info-label">学生:</span>
            <span class="info-value">{{ selectedAnswer.answeredBy.avatar }} {{ selectedAnswer.answeredBy.name }} ({{
              getGroupName(selectedAnswer.group) }})</span>
          </div>
          <div class="info-row">
            <span class="info-label">题目:</span>
            <span class="info-value">{{ selectedAnswer.title }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">提交时间:</span>
            <span class="info-value">{{ formatTime(selectedAnswer.createdAt) }}</span>
          </div>
        </div>

        <!-- 学生答案内容 -->
        <div class="answer-content">
          <h4>学生答案:</h4>
          <div class="answer-data">
            <div v-html="formatAnswerData(selectedAnswer)"></div>
          </div>
        </div>

        <!-- 评分区域 -->
        <div class="answer-scoring">
          <div class="score-input">
            <span class="score-label">调整分数:</span>
            <el-input-number v-model="reviewScore" :min="0" :max="100" :precision="0" size="small" />
            <span class="score-unit">分</span>
          </div>

          <div class="review-comment">
            <span class="comment-label">评语:</span>
            <el-input v-model="reviewComment" type="textarea" :rows="3" placeholder="请输入评语..." maxlength="200"
              show-word-limit />
          </div>
        </div>
      </div>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showAnswerModal = false">关闭</el-button>
          <el-button type="warning" @click="requestRevision">需要修改</el-button>
          <el-button type="primary" @click="confirmReview" :loading="reviewingAnswer">
            确认审核
          </el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 用户详情Modal -->
    <el-dialog v-model="showUserModal" title="用户详情" width="40%">
      <div v-if="selectedUser" class="user-detail">
        <div class="user-basic-info">
          <el-avatar :size="60" :src="selectedUser.avatar">
            {{ selectedUser.name?.charAt(0) }}
          </el-avatar>
          <div class="user-text-info">
            <h3>{{ selectedUser.name }}</h3>
            <p>{{ getGroupName(selectedUser.group) }}</p>
            <p>总分: {{ selectedUser.score || 0 }}分</p>
            <el-tag :type="selectedUser.isOnline ? 'success' : 'info'" size="small">
              {{ selectedUser.isOnline ? '在线' : '离线' }}
            </el-tag>
          </div>
        </div>

        <div class="user-answers">
          <h4>提交记录</h4>
          <div v-if="selectedUser.answers && selectedUser.answers.length > 0">
            <div v-for="answer in selectedUser.answers" :key="answer.id" class="user-answer-item">
              <span>{{ answer.title }}</span>
              <el-tag :type="answer.isReviewed ? 'success' : 'warning'" size="small">
                {{ answer.isReviewed ? `${answer.score}分` : '待审核' }}
              </el-tag>
            </div>
          </div>
          <div v-else class="no-answers">
            <el-empty description="暂无提交记录" :image-size="80"></el-empty>
          </div>
        </div>
      </div>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showUserModal = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 排名模态框 -->
    <el-dialog
      v-model="showRanking"
      title=""
      width="90%"
      :before-close="handleRankingClose"
      class="ranking-modal"
      :show-close="false"
      center
      style="margin-top:10px !important;"
    >
      <div class="ranking-container">
        <!-- 标题区域 -->
        <div class="ranking-header">
          <div class="celebration-icon">🏆</div>
          <h1 class="ranking-title">教学系统总结</h1>
          <p class="ranking-subtitle">恭喜所有同学完成地铁站设计课程！</p>
        </div>

        <div class="ranking-content">
          <!-- 小组排名 -->
          <div class="group-ranking-section">
            <h2 class="section-title">
              <i class="el-icon-s-flag"></i>
              小组排名
            </h2>
            <div class="ranking-list">
              <div 
                v-for="(group, index) in groupRankings" 
                :key="group.name"
                class="ranking-item group-item"
                :class="{
                  'first-place': index === 0,
                  'second-place': index === 1,
                  'third-place': index === 2
                }"
              >
                <div class="rank-number">
                  <span class="rank-badge">{{ index + 1 }}</span>
                  <span class="rank-emoji">
                    {{ index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅' }}
                  </span>
                </div>
                <div class="item-info">
                  <h3 class="item-name">{{ getGroupDisplayName(group.name) }}</h3>
                  <p class="member-count">{{ group.memberCount }} 名成员</p>
                </div>
                <div class="score-info">
                  <div class="total-score">{{ group.totalScore }}</div>
                  <div class="score-label">总分</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 个人排名 -->
          <div class="user-ranking-section">
            <h2 class="section-title">
              <i class="el-icon-user"></i>
              个人排名(前十名)
            </h2>
            <div class="ranking-list">
              <div 
                v-for="(user, index) in userRankings.slice(0, 10)"
                :key="user.id"
                class="ranking-item"
                :class="{
                  'first-place': index === 0,
                  'second-place': index === 1,
                  'third-place': index === 2
                }"
              >
                <div class="rank-number">
                  <span class="rank-badge">{{ index + 1 }}</span>
                  <span class="rank-emoji">
                    {{ index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅' }}
                  </span>
                </div>
                <div class="item-info">
                  <h3 class="item-name">{{ user.name || `用户${user.id}` }}</h3>
                  <p class="group-info">{{ getGroupDisplayName(user.group) }}</p>
                </div>
                <div class="score-info">
                  <div class="total-score">{{ user.score }}</div>
                  <div class="score-label">总分</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 底部按钮 -->
        <div class="ranking-footer">
          <el-button size="large" @click="handleRankingClose">关闭</el-button>
          <el-button type="primary" size="large" @click="exportRanking">
            <i class="el-icon-download"></i>
            导出排名
          </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { ElMessage, ElMessageBox, ElNotification } from 'element-plus'
import { socket, connectSocket, setAuthToken, isConnected } from '@/plugins/socket'
import { userApi, questionApi } from '@/api'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination } from 'swiper/modules'
import cytoscape from 'cytoscape'
import InteractiveGraph from '@/components/InteractiveGraph.vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

console.log('Admin.vue: 组件初始化')

// ==================== 响应式数据 ====================
// Swiper模块
const swiperModules = [Navigation, Pagination]
const currentStage = ref(0)
const settingStage = ref(null)
const refreshingUsers = ref(false)
const refreshingAnswers = ref(false)
const onlineUserCount = ref(0)

const  user_total_score = function(user) {
  return user.scores.reduce((sum, score) => sum + score.score, 0)
}

// 分组数据
const groups = ref([
  { id: '1', name: '组一', users: [] ,totalScore : 0 },
  { id: '2', name: '组二', users: [] ,totalScore : 0 },
  { id: '3', name: '组三', users: [] ,totalScore : 0 },
  { id: '4', name: '组四', users: [] ,totalScore : 0 }
])

// 阶段定义
const stages = [
  { value: 0, label: '阶段一' },
  { value: 1, label: '阶段二' },
  { value: 2, label: '阶段三' },
  { value: 3, label: '阶段四' },
  { value: 4, label: '阶段五' }
]

// 答案管理
const answers = ref([])
const selectedGroup = ref('')
const selectedAnswerGroup = ref('all')

// 排名相关状态
const showRanking = ref(false)
const selectedAnswerStage = ref('all')

// Modal相关
const showAnswerModal = ref(false)
const showUserModal = ref(false)
const selectedAnswer = ref(null)
const selectedUser = ref(null)
const reviewScore = ref(0)
const reviewComment = ref('')
const reviewingAnswer = ref(false)

// Swiper和Cytoscape相关
const subwaySwiper = ref(null)
const swiperInstance = ref(null)
const cytoscapeStage1 = ref(null)
const cytoscapeStage2 = ref(null)
const cytoscapeInstances = ref({
  stage1: null,
  stage2: null
})

// ==================== 计算属性 ====================
const filteredAnswers = computed(() => {
  return answers.value.filter(answer => {
    const groupMatch = selectedAnswerGroup.value === 'all' || answer.group === selectedAnswerGroup.value
    const stageMatch = selectedAnswerStage.value === 'all' || answer.stage === selectedAnswerStage.value
    return groupMatch && stageMatch
  })
})

// 小组排名计算
const groupRankings = computed(() => {
  const groupStats = {}
  
  // 初始化小组数据
  const groupNames = ['组一', '组二', '组三', '组四']
  groupNames.forEach(name => {
    groupStats[name] = {
      name,
      totalScore: 0,
      memberCount: 0,
      members: []
    }
  })
  
  // 统计每个小组的总分和成员数
  groups.value.forEach(group => {
    group.users.forEach(user => {
      const groupName = user.group || 'text' // 默认分组
      
        groupStats[group.name].totalScore += user.score || 0
        groupStats[group.name].memberCount += 1
        groupStats[group.name].members.push(user)
      
    })
  })
  
  console.log('groupRankings: ', groups.value)
  
  // 转换为数组并按总分排序
  return Object.values(groupStats).sort((a, b) => b.totalScore - a.totalScore)
})

// 个人排名计算
const userRankings = computed(() => {
  const allUsers = []
  
  // 收集所有用户
  groups.value.forEach(group => {
    group.users.forEach(user => {
      allUsers.push({
        ...user,
        score: user.score || 0
      })
    })
  })
  
  // 按分数排序
  return allUsers.sort((a, b) => b.score - a.score)
})

// ==================== 方法 ====================
const getCurrentStageLabel = () => {
  const stage = stages.find(s => s.value === currentStage.value)
  return stage ? stage.label : '未知阶段'
}

const getGroupName = (groupId) => {
  const group = groups.value.find(g => g.id === groupId)
  return group ? group.name : groupId
}

const getGroupDisplayName = (groupName) => {
  return   groupName || '未知组'
}

const getTopThreeUsers = (users) => {
  // 按分数从高到低排序，然后取前三名
  return users
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 3)
}

const getGroupTagType = (group) => {
  const onlineCount = group.users.filter(u => u.isOnline).length
  if (onlineCount === 0) return 'info'
  if (onlineCount === group.users.length) return 'success'
  return 'warning'
}

const getUserProgressType = (user) => {
  if (user.currentStage === currentStage.value) return 'success'
  if (user.currentStage < currentStage.value) return 'danger'
  return 'info'
}

const getUserProgressText = (user) => {
  const stage = stages.find(s => s.value === user.currentStage)
  return stage ? stage.label : '未知'
}

const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleString('zh-CN')
}

const formatAnswerData = (answerData) => {
  console.log('formatAnswerData', answerData)
  let {stage,answer} = answerData 
  if( answer[0] == '{') answer = JSON.parse(answer)
  if( stage == 0 ){
    return answer.message
  }
  else if ( stage == 1){
   let {name,distance,isTransfer,capacity,id} = answer
   return `站点名：${name}
距离下一站的距离（KM）：${distance}
是否为换乘站：${isTransfer}
最大客流数：${capacity}
站点ID编号:${id}
`

  }
  else if ( stage == 2 || stage == 3){
    let {question,selectedOption,correctAnswer} = answer
    console.log('formatAnswerData', answer)
    return `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; padding: 20px; border-radius: 8px; box-shadow: 0 2px 12px rgba(0,0,0,0.1); background: #fff;">
        <h2 style="color: #1a73e8; font-size: 22px; margin-bottom: 16px; border-bottom: 2px solid #e8f0fe; padding-bottom: 8px;">问题详情</h2>
        <p style="margin: 12px 0; font-size: 16px; color: #202124; background: #f8f9fa; padding: 12px; border-radius: 6px;">${question}</p>
        <h2 style="color: #188038; font-size: 20px; margin: 20px 0 12px;">已选答案</h2>
        <p style="margin: 12px 0; font-size: 16px; color: #202124; background: #e6f4ea; padding: 12px; border-radius: 6px; border-left: 4px solid #34a853;">${selectedOption}</p>
        <h2 style="color: #c5221f; font-size: 20px; margin: 20px 0 12px;">参考答案</h2>
        <p style="margin: 12px 0; font-size: 16px; color: #202124; background: #fce8e6; padding: 12px; border-radius: 6px; border-left: 4px solid #ea4335;">${correctAnswer}</p>
      </div>
    `
    

  }
  else if ( stage == 3) {
    return `TODO`

  }
  else if ( stage == 4) {
      return `TODO`
  }
  else {
    try {
      if (typeof answer === 'string') {
        return JSON.stringify(JSON.parse(answer), null, 2)
      }
      return JSON.stringify(answer, null, 2)
    } catch (e) {
      return answer
    }
  }
}

const getAnimationTagType = () => {
  switch (currentStage.value) {
    case 1: return 'primary'
    case 2: return 'success'
    case 3: return 'warning'
    default: return 'info'
  }
}

const getAnimationDescription = () => {
  switch (currentStage.value) {
    case 1: return '散点图 - 独立站点'
    case 2: return '列表图 - 线性连接'
    case 3: return '网络图 - 复杂关系'
    default: return '等待阶段选择'
  }
}

// ==================== Swiper和Cytoscape管理 ====================
const onSwiperInit = (swiper) => {
  swiperInstance.value = swiper
  console.log('Swiper initialized:', swiper)
}

// 创建 tooltip 元素
const createTooltip = () => {
  let tooltip = document.getElementById('cytoscape-tooltip')
  if (!tooltip) {
    tooltip = document.createElement('div')
    tooltip.id = 'cytoscape-tooltip'
    tooltip.style.cssText = `
      position: absolute;
      background: transparent;
      color: white;
      padding: 0;
      border-radius: 0;
      font-size: 14px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.2s ease;
      max-width: 250px;
      line-height: 1.4;
    `
    document.body.appendChild(tooltip)
  }
  return tooltip
}

// 显示 tooltip
const showTooltip = (event, nodeData) => {
  const tooltip = createTooltip()
  const info = {
    name: nodeData.name,
    distance: nodeData.distance,
    isTransfer: nodeData.isTransfer,
    capacity: nodeData.capacity,
    id: nodeData.stationId
  }
  
  const pythonDict = `{
  "name": "${info.name}",
  "distance": ${info.distance},
  "isTransfer": ${info.isTransfer ? 'True' : 'False'},
  "capacity": ${info.capacity},
  "id": ${info.id}
}`
  
  tooltip.innerHTML = `
    <div style="font-family: 'Consolas', 'Monaco', 'Courier New', monospace; 
                font-size: 13px; 
                line-height: 1.5; 
                white-space: pre; 
                color: #ABB2BF;
                background: rgba(40, 44, 52, 0.95);
                border: 1px solid #528BFF;
                border-radius: 8px;
                padding: 16px;
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
                backdrop-filter: blur(10px);">
<span style="color: #98C379;"># Python 字典格式</span>
<span style="color: #E06C75;">station_data</span> <span style="color: #56B6C2;">=</span> ${pythonDict}
    </div>
  `
  
  tooltip.style.left = event.originalEvent.pageX + 10 + 'px'
  tooltip.style.top = event.originalEvent.pageY - 10 + 'px'
  tooltip.style.opacity = '1'
}

// 隐藏 tooltip
const hideTooltip = () => {
  const tooltip = document.getElementById('cytoscape-tooltip')
  if (tooltip) {
    tooltip.style.opacity = '0'
  }
}

// 为节点添加悬停事件
const addNodeHoverEvents = (cy) => {
  if (!cy) return
  
  cy.on('mouseover', 'node', function(event) {
    const node = event.target
    const nodeData = node.data()
    showTooltip(event, nodeData)
  })
  
  cy.on('mouseout', 'node', function(event) {
    hideTooltip()
  })
  
  cy.on('mousemove', 'node', function(event) {
    const tooltip = document.getElementById('cytoscape-tooltip')
    if (tooltip && tooltip.style.opacity === '1') {
      tooltip.style.left = event.originalEvent.pageX + 10 + 'px'
      tooltip.style.top = event.originalEvent.pageY - 10 + 'px'
    }
  })
}

// 节点颜色动画函数
const animateNodeColor = (nodeId, finalColor = '#FFD700', duration = 2000) => {
  if (!cytoscapeInstances.value.stage1) {
    console.warn('Cytoscape Stage1 实例未初始化')
    return
  }

  const cy = cytoscapeInstances.value.stage1
  const node = cy.getElementById(nodeId)
  
  if (!node.length) {
    console.warn(`节点 ${nodeId} 未找到`)
    return
  }

  // 保存原始颜色
  const originalColor = node.style('background-color')
  
  // 闪烁颜色序列
  const blinkColors = ['#FF4444', '#44FF44', '#4444FF', '#FFFF44', '#FF44FF', '#44FFFF']
  let currentColorIndex = 0
  let blinkCount = 0
  const maxBlinks = Math.floor(duration / 200) // 每200ms闪烁一次
  
  // 开始闪烁动画
  const blinkInterval = setInterval(() => {
    if (blinkCount >= maxBlinks) {
      // 动画结束，设置最终颜色
      node.style('background-color', finalColor)
      clearInterval(blinkInterval)
      console.log(`节点 ${nodeId} 动画完成，最终颜色: ${finalColor}`)
      return
    }
    
    // 设置闪烁颜色
    const blinkColor = blinkColors[currentColorIndex % blinkColors.length]
    node.style('background-color', blinkColor)
    
    currentColorIndex++
    blinkCount++
  }, 200) // 每200毫秒闪烁一次
  
  console.log(`开始节点 ${nodeId} 的颜色动画，持续 ${duration}ms`)
}

const onSlideChange = (swiper) => {
  const activeIndex = swiper.activeIndex
  console.log('Slide changed to:', activeIndex)
  // 可以在这里添加其他逻辑
}

const syncSwiperWithStage = () => {
  if (swiperInstance.value && currentStage.value >= 0 && currentStage.value <= 4) {
    const targetSlide = currentStage.value  // 阶段1对应slide 0
    swiperInstance.value.slideTo(targetSlide)
  }
}

const initCytoscapeGraphs = async () => {
  await nextTick()
  
  // 站点数据
  const stations = [
    { 
      id: 'southwest', 
      name: '西南枢纽', 
      group: 'group1', 
      color: '#FF6B6B',
      distance: 1.2,
      isTransfer: true,
      capacity: 20,
      stationId: 1,
      position: { x: 50, y: 50 },

    },
    { 
      id: 'chaoqiang', 
      name: '超强街', 
      group: 'group2', 
      color: '#4ECDC4',
      distance: 2.3,
      isTransfer: false,
      capacity: 15,
      stationId: 2,
      position: { x: 150, y: 100 },

    },
    { 
      id: 'silicon', 
      name: '硅谷大街', 
      group: 'group3', 
      color: '#45B7D1',
      distance: 1.8,
      isTransfer: true,
      capacity: 25,
      stationId: 3,
      position: { x: 300, y: 250 },

    },
    { 
      id: 'people', 
      name: '人民广场', 
      group: 'group4', 
      color: '#96CEB4',
      distance: 3.1,
      isTransfer: true,
      capacity: 30,
      stationId: 4,
      position: { x: 400, y: 280 },

    }
  ]

  // 阶段一：散点图
  if (cytoscapeStage1.value) {
    cytoscapeInstances.value.stage1 = cytoscape({
      container: cytoscapeStage1.value,
      elements: stations.map(station => ({
        data: { 
          id: station.id, 
          label: station.name, 
          color: station.color,
          name: station.name,
          distance: station.distance,
          isTransfer: station.isTransfer,
          capacity: station.capacity,
          stationId: station.stationId,
        },
        position: station.position
      })),
      style: [
        {
          selector: 'node',
          style: {
            'background-color': '#fff',
            'border-color': '#000',
            'border-width': 2,
            'label': 'data(label)',
            'width': 60,
            'height': 60,
            'text-valign': 'center',
            'text-halign': 'center',
            'color': '#000',
            'font-size': '12px',
            'font-weight': 'bold'
          }
        }
      ],
      layout: {
        name: 'preset',
        // positions: stations.map(station => ({ x: station.x, y: station.y }))
      }
    })
    
    // 为阶段一添加悬停事件
    addNodeHoverEvents(cytoscapeInstances.value.stage1)
  }

  // 阶段二：列表图
  if (cytoscapeStage2.value) {
    const listElements = [
      ...stations.map(station => ({
        data: { id: station.id, label: station.name, color: station.color },
        position: station.position
      })),
      { data: { id: 'edge1', source: 'southwest', target: 'chaoqiang' } },
      { data: { id: 'edge2', source: 'chaoqiang', target: 'silicon' } },
      { data: { id: 'edge3', source: 'silicon', target: 'people' } }
    ]

    cytoscapeInstances.value.stage2 = cytoscape({
      container: cytoscapeStage2.value,
      elements: listElements,
      style: [
        {
          selector: 'node',
          style: {
            'background-color': '#fff',
            'border-color': '#000',
            'border-width': 2,
            'label': 'data(label)',
            'width': 50,
            'height': 50,
            'text-valign': 'center',
            'text-halign': 'center',
            'color': '#000',
            'font-size': '10px',
            'font-weight': 'bold'
          }
        },
        {
          selector: 'edge',
          style: {
            'width': 4,
            'line-color': '#1E88E5',
            'target-arrow-color': '#1E88E5',
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier'
          }
        }
      ],
      layout: {
        name: 'preset',
        
      }
    })
  }

  // 阶段三现在使用 InteractiveGraph 组件，不需要手动初始化
}

// ==================== 阶段控制 ====================
const setStage = async (stage) => {
  try {
    settingStage.value = stage
    
    if (!socket.value) {
      ElMessage.error('Socket连接未建立')
      return
    }

    // 发送阶段设置事件
    socket.value.emit('stage:set', { stage })
    
    // 同步Swiper到对应阶段
    syncSwiperWithStage()
    // 设置 答案管理 为当前阶段
    selectedAnswerStage.value = stage
    
    ElMessage.success(`正在切换到${getCurrentStageLabel()}...`)
    
  } catch (error) {
    console.error('设置阶段失败:', error)
    ElMessage.error('设置阶段失败')
  } finally {
    settingStage.value = null
  }
}

// ==================== 数据获取 ====================
const fetchUsers = async () => {
  try {
    refreshingUsers.value = true
    const usersData = await userApi.getUsers()
    console.log('Admin.vue: 获取用户数据:', usersData)
    
    // 重置分组数据
    groups.value.forEach(group => {
      group.users = []
      group.totalScore = 0
    })
    
    let onlineCount = 0
    
    // 按组分配用户
    usersData.forEach(user => {
      const group = groups.value.find(g => g.id === user.group)
      if (group) {
        group.users.push(user)
        group.totalScore += user.score || 0
      }
      if (user.isOnline) {
        onlineCount++
      }
    })
    
    onlineUserCount.value = onlineCount
    
  } catch (error) {
    console.error('获取用户数据失败:', error)
    ElMessage.error('获取用户数据失败')
  } finally {
    refreshingUsers.value = false
  }
}

const fetchAnswers = async () => {
  try {
    console.log('fetch answser --->')
    refreshingAnswers.value = true
    const answersData = await questionApi.getQuestions()
    answers.value = answersData

    // TODO 遍历每个答案, 对答案进行自动审核, 执行 如果答案正确后的触发事件
    for( let answer of answersData ) {
      console.log('Admin.vue: 答案:', answer)
      if( answer.stage  == 1 ) {
        // TODO : 会重复的点亮, 需要优化, 只点亮一次
        if( answer.group  == "group1"  && answer.baseScore == 50 /*magic number */) {
          animateNodeColor('southwest')
        }
        else if( answer.group  == "group2"  && answer.baseScore == 50 /*magic number */) {
          animateNodeColor('chaoqiang')
        }
        else if( answer.group  == "group3"  && answer.baseScore == 50 /*magic number */) {
          animateNodeColor('silicon')
        }
        else if( answer.group  == "group4"  && answer.baseScore == 50 /*magic number */) {
          animateNodeColor('people')
        }else{
          console.log('Admin.vue: 答案:', answer)
        }

      }
    }
    
  } catch (error) {
    console.error('获取答案数据失败:', error)
    ElMessage.error('获取答案数据失败')
  } finally {
    refreshingAnswers.value = false
  }
}

const refreshUsers = () => {
  fetchUsers()
}

// 显示排名模态框
const showRankingModal = async () => {
  console.log('showRankingModal: 开始显示排名模态框')
  refreshingUsers.value = true
  try {
    // 先刷新用户数据
    console.log('showRankingModal: 正在获取用户数据')
    await fetchUsers()
    console.log('showRankingModal: 用户数据获取完成:', groups.value)
    
    // 显示模态框
    console.log('showRankingModal: 设置 showRanking = true')
    showRanking.value = true
    console.log('showRankingModal: showRanking 当前值:', showRanking.value)
    
    // 激活庆祝动画
    setTimeout(() => {
      console.log('showRankingModal: 激活庆祝动画')
      
      // 动态导入confetti库并创建自定义canvas
      import('canvas-confetti').then((confetti) => {
        // 创建一个自定义的canvas元素
        const canvas = document.createElement('canvas')
        canvas.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 10000;
        `
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
        document.body.appendChild(canvas)
        
        // 创建confetti实例
        const myConfetti = confetti.default.create(canvas, {
          resize: true,
          useWorker: true
        })
        
        // 触发多次彩带效果
        const fireConfetti = () => {
          myConfetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          })
          
          // 从左右两侧发射
          myConfetti({
            particleCount: 50,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
          })
          
          myConfetti({
            particleCount: 50,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
          })
        }
        
        // 立即触发
        fireConfetti()
        
        // 延迟再次触发
        setTimeout(fireConfetti, 500)
        setTimeout(fireConfetti, 1000)
        
        // 5秒后清理canvas
        setTimeout(() => {
          if (canvas && canvas.parentNode) {
            document.body.removeChild(canvas)
          }
        }, 5000)
      })
    }, 500)
    
  } catch (error) {
    console.error('获取排名数据失败:', error)
    ElMessage.error('获取排名数据失败')
  } finally {
    refreshingUsers.value = false
  }
}

// 关闭排名模态框
const handleRankingClose = () => {
  showRanking.value = false
}

// 导出排名数据
const exportRanking = () => {
  try {
    const rankingData = {
      timestamp: new Date().toISOString(),
      groupRankings: groupRankings.value,
      userRankings: userRankings.value.slice(0, 20) // 只导出前20名
    }
    
    const dataStr = JSON.stringify(rankingData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `地铁站设计课程排名_${new Date().toLocaleDateString()}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    
    ElMessage.success('排名数据导出成功！')
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败，请重试')
  }
}

const refreshAnswers = () => {
  refreshUsers()
  fetchAnswers()
}

const filterAnswers = () => {
  // 过滤逻辑已在计算属性中实现
}

// ==================== 用户交互 ====================
const selectGroup = (groupId) => {
  selectedGroup.value = selectedGroup.value === groupId ? '' : groupId
}

const showUserDetail = (user) => {
  selectedUser.value = user
  showUserModal.value = true
}

const showAnswerDetail = (answer) => {
  selectedAnswer.value = answer
  console.log(selectedAnswer.value)
  reviewScore.value = answer.baseScore || 0
  reviewComment.value = answer.comment || ''
  showAnswerModal.value = true
}

const confirmReview = async () => {
  try {
    reviewingAnswer.value = true
    
    await questionApi.updateQuestionScore(selectedAnswer.value._id, {
      baseScore: reviewScore.value,
      comment: reviewComment.value,
      isReviewed: true
    })
    
    
    
    ElMessage.success('审核完成')
    
    // 刷新用户数据以更新分数
    fetchUsers()
    
  } catch (error) {
    console.error('审核失败:', error)
    ElMessage.error('审核失败')
  } finally {
    reviewingAnswer.value = false
  }
}

const requestRevision = async () => {
  try {
    await ElMessageBox.confirm(
      '确定要求学生修改这个答案吗？',
      '确认操作',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    // 这里可以发送通知给学生要求修改
    showAnswerModal.value = false
    ElMessage.success('已通知学生修改')
    
  } catch (error) {
    // 用户取消操作
  }
}

// ==================== Socket事件处理 ====================
const initSocketListeners = () => {
  if (!socket.value) return

  // 阶段变更成功
  socket.value.on('stage:changed', (data) => {
    currentStage.value = data.stage
    ElNotification({
      title: '阶段更新',
      message: `所有学生已进入${getCurrentStageLabel()}`,
      type: 'success'
    })
    // 同步Swiper到新阶段
    syncSwiperWithStage()
    fetchUsers() // 刷新用户状态
  })

  // 阶段设置错误
  socket.value.on('stage:error', (error) => {
    ElMessage.error(`阶段设置失败: ${error.message}`)
  })

  // 用户上线/离线
  socket.value.on('user:online', () => {
    fetchUsers()
  })

  socket.value.on('user:offline', () => {
    fetchUsers()
  })

  // 题目数据更新
  socket.value.on('question:update', () => {
    fetchAnswers()
    fetchUsers()
  })
}

const removeSocketListeners = () => {
  if (!socket.value) return
  
  socket.value.off('stage:changed')
  socket.value.off('stage:error')
  socket.value.off('user:online')
  socket.value.off('user:offline')
  socket.value.off('question:update')
}

// ==================== 生命周期 ====================
onMounted(async () => {
  console.log('Admin.vue: 组件挂载')
  
  // 设置管理员认证
  const adminToken = 'admin_token' // admin的token是固定的,就是admin,这个是写死的,为了方便
  setAuthToken(adminToken)
   // 保存令牌到localStorage，用于持久化会话
   // 这样就可以 以admin的方式调用 api 了
   localStorage.setItem('token', adminToken)
  
  // 建立Socket连接
  connectSocket()
  
  // 等待连接建立后初始化事件监听
  setTimeout(() => {
    initSocketListeners()
  }, 1000)
  
  // 获取初始数据
  // fetchUsers() admin 不需要验证
  fetchAnswers()
  
  // 初始化Cytoscape图表
  setTimeout(() => {
    initCytoscapeGraphs()
  }, 1500) // 等待DOM完全渲染

})

onUnmounted(() => {
  console.log('Admin.vue: 组件卸载')
  removeSocketListeners()
  
  // 清理Cytoscape实例
  Object.values(cytoscapeInstances.value).forEach(instance => {
    if (instance) {
      instance.destroy()
    }
  })
  
  // 清理tooltip元素
  const tooltip = document.getElementById('cytoscape-tooltip')
  if (tooltip) {
    document.body.removeChild(tooltip)
  }
})

// 暴露给外部使用的方法
defineExpose({
  animateNodeColor
})
</script>

<style scoped>
.admin-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
  box-sizing: border-box;
}

/* ==================== 顶部控制栏 ==================== */
.admin-header {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.header-left {
  flex: 1;
}

.admin-title {
  color: #1E88E5;
  margin: 0 0 10px 0;
  font-size: 24px;
  font-weight: 600;
}

.connection-status {
  display: flex;
  align-items: center;
  gap: 15px;
}

.online-count {
  color: #666;
  font-size: 14px;
}

.stage-controls {
  text-align: center;
}

.stage-controls h3 {
  margin: 0 0 15px 0;
  color: #2c3e50;
  font-size: 16px;
}

.stage-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.stage-btn {
  min-width: 100px;
  border-radius: 8px;
  font-weight: 500;
}

.current-stage-info {
  text-align: center;
}

/* ==================== 地铁动画展示区域 ==================== */
.subway-animation-section {
  /* height: 100%; */
  display: flex;
  flex-direction: column;
}

.animation-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.animation-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 18px;
}

.animation-controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-end;
}

.test-animation-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.subway-swiper-container {
  position: relative;
  flex: 1;
  min-height: 400px;
}

.subway-swiper {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  overflow: hidden;
}

.subway-slide {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.slide-header {
  text-align: center;
  margin-bottom: 15px;
}

.slide-header h4 {
  margin: 0 0 5px 0;
  color: #2c3e50;
  font-size: 16px;
}

.slide-header p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.cytoscape-container {
  flex: 1;
  background: white;
  border-radius: 6px;
  border: 1px solid #e1e8ed;
  min-height: 500px;
}

.stage1-container {
  border-left: 4px solid #FF6B6B;
}

.stage2-container {
  border-left: 4px solid #4ECDC4;
}

.stage3-container {
  border-left: 4px solid #45B7D1;
}

.interactive-graph-wrapper {
  flex: 1;
  background: white;
  border-radius: 6px;
  border: 1px solid #e1e8ed;
  min-height: 200px;
  overflow: hidden;
}

/* Swiper导航样式覆盖 */
.subway-swiper :deep(.swiper-button-next),
.subway-swiper :deep(.swiper-button-prev) {
  color: #1E88E5;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  margin-top: -16px;
}

.subway-swiper :deep(.swiper-button-next::after),
.subway-swiper :deep(.swiper-button-prev::after) {
  font-size: 14px;
}

.subway-swiper :deep(.swiper-pagination-bullet) {
  background: #1E88E5;
  opacity: 0.5;
}

.subway-swiper :deep(.swiper-pagination-bullet-active) {
  opacity: 1;
}

/* ==================== 主要内容区域 ==================== */
.admin-content {
  /* display: flex; */
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  /* min-height: 70vh; */
  /* width: 500px; */
  justify-items: center;
  /* height: 1000px; */
}

.white-panel {
  background: white;
  border-radius: 10px;
  padding: 10px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.left-panel {
  flex: 1.2;
  /* min-height: 70vh; */
  width: 600px;
  height:750px;
  overflow-y: auto;
}

.right-panel {
  flex: 0.8;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 600px;
}

/* 右侧上半部分和下半部分 */
.top-section, .bottom-section {
  display: flex;
  flex-direction: column;
}

.bottom-section {
  flex: 1; /* 占据剩余空间 */
  min-height: 35vh;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
  padding-bottom: 2px;
  border-bottom: 1px solid #eee;
}

.panel-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 18px;
}

/* ==================== 分组面板 ==================== */
.groups-grid {
  display: grid;
  grid-template-columns: 1fr; /*占整行 */
  gap: 2px;
  overflow-y: auto;
}

.group-panel {
  border: 2px solid #e1e8ed;
  border-radius: 10px;
  /* padding: 15px; */
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  overflow: hidden;
  min-height:110px;
}

.group-panel:hover {
  border-color: #1E88E5;
  box-shadow: 0 4px 12px rgba(30, 136, 229, 0.15);
}

.group-panel.active-group {
  border-color: #1E88E5;
  background: rgba(30, 136, 229, 0.05);
}

.group-header {
  display: flex;
  flex-direction: column;
  background-color: #ccc;
  justify-content: center;
  align-items: center;
  padding: 10px 5px;
  min-width: 110px;
}

.group-header h4 {
  margin: 0 0 8px 0;
  color: #2c3e50;
  font-size: 16px;
  text-orientation: upright;
  text-align: center;
  writing-mode: vertical-rl;
}

.group-users {
  display: flex;
  flex: 1;
  padding: 10px;
  gap: 10px;
}

.user-item {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 10px;
  padding: 8px;
  border-radius: 6px;
  margin-bottom: 5px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.user-item:hover {
  background: rgba(30, 136, 229, 0.08);
}


.user-avatar {
  position: relative;
}

.user-status {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ccc;
  bottom: 0;
  right: 0;
  border: 2px solid white;
}

.user-status.online {
  background: #4CAF50;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #2c3e50;
}

.user-score {
  font-size: 12px;
  color: #666;
}

/* ==================== 答案管理 ==================== */
.answer-filters {
  display: flex;
  gap: 10px;
  align-items: center;
}

.answers-list {
  flex: 1;
  overflow-y: auto;
  /* max-height: calc(35vh - 100px); */
}

.answer-item {
  border: 1px solid #e1e8ed;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.answer-layout {
  display: flex;
  gap: 15px;
  align-items: flex-start;
}

.user-info-section {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 10px;
  min-width: 80px;
  background-color: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-color: #1f0ada09;
  flex-shrink: 0;
}

.user-avatar {
  font-size:30px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  /* font-size: 18px; */
  /* box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1); */
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-name {
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
}

.user-group {
  font-size: 12px;
  color: #7f8c8d;
  background: #ecf0f1;
  padding: 2px 6px;
  border-radius: 10px;
  text-align: center;
}

.answer-info-section {
  flex: 1;
  min-width: 0;
}

.answer-item:hover {
  border-color: #1E88E5;
  box-shadow: 0 2px 8px rgba(30, 136, 229, 0.15);
}

.answer-item.pending {
  border-left: 4px solid #FF9800;
}

.answer-item.reviewed {
  border-left: 4px solid #4CAF50;
}

.answer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.answer-title {
  font-weight: 500;
  color: #2c3e50;
}

.answer-meta {
  display: flex;
  gap: 15px;
  font-size: 12px;
  color: #666;
}

.answer-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.answer-score {
  background: linear-gradient(135deg, #FF6B6B, #FF8E53);
  color: white !important;
  padding: 4px 12px;
  border-radius: 16px;
  font-weight: bold;
  font-size: 13px;
  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  animation: scoreGlow 2s ease-in-out infinite alternate;
}

.answer-score i {
  color: #FFD700;
  font-size: 14px;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2));
}

@keyframes scoreGlow {
  0% {
    box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
  }
  100% {
    box-shadow: 0 4px 16px rgba(255, 107, 107, 0.5);
  }
}

.empty-state {
  text-align: center;
  padding: 40px;
}

/* ==================== Modal样式 ==================== */
.answer-detail {
  max-height: 60vh;
  overflow-y: auto;
}

.answer-info {
  margin-bottom: 20px;
}

.info-row {
  display: flex;
  margin-bottom: 10px;
}

.info-label {
  width: 80px;
  font-weight: 500;
  color: #2c3e50;
}

.info-value {
  color: #666;
}

.answer-content {
  margin-bottom: 20px;
}

.answer-content h4 {
  margin-bottom: 10px;
  color: #2c3e50;
}

.answer-data {
  background: #f8f9fa;
  border-radius: 6px;
  padding: 15px;
  border: 1px solid #e1e8ed;
}

.answer-data pre {
  margin: 0;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 13px;
  line-height: 1.5;
  color: #2c3e50;
}

.answer-scoring {
  border-top: 1px solid #eee;
  padding-top: 20px;
}

.score-input {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.score-label {
  font-weight: 500;
  color: #2c3e50;
}

.score-unit {
  color: #666;
}

.review-comment {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.comment-label {
  font-weight: 500;
  color: #2c3e50;
}

.user-detail {
  max-height: 50vh;
  overflow-y: auto;
}

.user-basic-info {
  display: flex;
  gap: 15px;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.user-text-info h3 {
  margin: 0 0 5px 0;
  color: #2c3e50;
}

.user-text-info p {
  margin: 0 0 5px 0;
  color: #666;
}

.user-answers h4 {
  margin-bottom: 15px;
  color: #2c3e50;
}

.user-answer-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border: 1px solid #e1e8ed;
  border-radius: 6px;
  margin-bottom: 8px;
}

.no-answers {
  text-align: center;
  padding: 20px;
}

/* ==================== 响应式设计 ==================== */
@media (max-width: 1400px) {
  .admin-container {
    max-width: 100%;
    padding: 15px;
  }
}

@media (max-width: 1200px) {
  .admin-content {
    flex-direction: column;
  }
  
  .left-panel {
    min-height: 50vh;
    flex: none;
  }
  
  .right-panel {
    flex-direction: row;
    gap: 20px;
    flex: none;
  }
  
  .top-section, .bottom-section {
    flex: 1;
    min-height: auto;
  }
  
  .groups-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .admin-container {
    padding: 10px;
  }
  
  .admin-header {
    flex-direction: column;
    gap: 20px;
  }
  
  .stage-buttons {
    flex-wrap: wrap;
  }
  
  .stage-btn {
    min-width: 80px;
  }
  
  .admin-content {
    gap: 15px;
  }
  
  .right-panel {
    flex-direction: column;
    gap: 15px;
  }
  
  .answer-filters {
    flex-direction: column;
    align-items: stretch;
  }
  
  .answer-meta {
    flex-direction: column;
    gap: 5px;
  }

  .answer-layout {
    flex-direction: column;
    gap: 10px;
  }

  .user-info-section {
    min-width: auto;
    justify-content: center;
  }

  .user-details {
    text-align: center;
  }
}

/* 排名模态框样式 */
.ranking-modal :deep(.el-dialog) {
  margin-top:10px !important;
  border-radius: 20px;
  overflow: hidden;
  z-index: 1000 !important;
}

.ranking-modal :deep(.el-overlay) {
  z-index: 999 !important;
}

.ranking-modal :deep(.el-dialog__body) {
  padding: 0;
}

.ranking-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 80vh;
  color: white;
}

.ranking-header {
  text-align: center;
  padding: 40px 20px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.celebration-icon {
  font-size: 80px;
  margin-bottom: 20px;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
  60% {
    transform: translateY(-10px);
  }
}

.ranking-title {
  font-size: 48px;
  font-weight: bold;
  margin: 0 0 10px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  background: linear-gradient(45deg, #ffd700, #ffed4e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.ranking-subtitle {
  font-size: 20px;
  opacity: 0.9;
  margin: 0;
}

.ranking-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding: 40px;
}

.section-title {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 30px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.section-title i {
  font-size: 32px;
}

.ranking-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.ranking-item {
  display: flex;
  align-items: center;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  border: 2px solid transparent;
  min-height: 100px;
  margin-bottom: 10px;
}

.ranking-item.user-item {
  padding: 15px 20px;
  min-height: 80px;
}

.ranking-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.ranking-item.first-place {
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  color: #333;
  border-color: #ffd700;
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
}

.ranking-item.second-place {
  background: linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 100%);
  color: #333;
  border-color: #c0c0c0;
  box-shadow: 0 0 20px rgba(192, 192, 192, 0.5);
}

.ranking-item.third-place {
  background: linear-gradient(135deg, #cd7f32 0%, #daa520 100%);
  color: #fff;
  border-color: #cd7f32;
  box-shadow: 0 0 20px rgba(205, 127, 50, 0.5);
}

.rank-number {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 20px;
  min-width: 80px;
}

.user-item .rank-number {
  min-width: 60px;
  margin-right: 15px;
}

.rank-badge {
  font-size: 24px;
  font-weight: bold;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  margin-bottom: 5px;
}

.user-item .rank-badge {
  font-size: 18px;
  width: 40px;
  height: 40px;
  margin-bottom: 3px;
}

.first-place .rank-badge {
  background: rgba(0, 0, 0, 0.1);
}

.second-place .rank-badge {
  background: rgba(0, 0, 0, 0.1);
}

.third-place .rank-badge {
  background: rgba(255, 255, 255, 0.2);
}

.rank-emoji {
  font-size: 20px;
}

.user-item .rank-emoji {
  font-size: 16px;
}

.item-info {
  flex: 1;
  margin-right: 20px;
}

.item-name {
  font-size: 22px;
  font-weight: bold;
  margin: 0 0 5px 0;
}

.user-item .item-name {
  font-size: 18px;
  margin: 0 0 3px 0;
}

.member-count,
.group-info {
  font-size: 14px;
  opacity: 0.8;
  margin: 0;
}

.user-item .group-info {
  font-size: 12px;
  opacity: 0.7;
}

.score-info {
  text-align: center;
  min-width: 100px;
}

.user-item .score-info {
  min-width: 80px;
}

.total-score {
  font-size: 32px;
  font-weight: bold;
  line-height: 1;
}

.user-item .total-score {
  font-size: 24px;
}

.score-label {
  font-size: 12px;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.user-item .score-label {
  font-size: 10px;
}

.ranking-footer {
  padding: 30px 40px;
  text-align: center;
  background: rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
  gap: 20px;
}

.ranking-footer .el-button {
  padding: 15px 30px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 25px;
  border: none;
  transition: all 0.3s ease;
}

.ranking-footer .el-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .ranking-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .ranking-title {
    font-size: 36px;
  }
  
  .section-title {
    font-size: 24px;
  }
}

@media (max-width: 768px) {
  .ranking-header {
    padding: 30px 15px;
  }
  
  .celebration-icon {
    font-size: 60px;
  }
  
  .ranking-title {
    font-size: 28px;
  }
  
  .ranking-subtitle {
    font-size: 16px;
  }
  
  .ranking-content {
    padding: 20px;
    gap: 20px;
  }
  
  .ranking-item {
    padding: 15px;
  }
  
  .item-name {
    font-size: 18px;
  }
  
  .total-score {
    font-size: 24px;
  }
  
  .ranking-footer {
    padding: 20px;
    flex-direction: column;
  }
}
</style>
