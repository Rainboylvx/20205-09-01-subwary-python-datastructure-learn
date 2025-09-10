<template>
  <div class="login-container">
    <!-- 课程介绍区域 -->
    <div class="course-intro">
      <div class="intro-content">
        <h1 class="intro-title">🏙️ 智慧城市导航系统数据建设</h1>
        <div class="intro-text">
          <p>在座的各位都是未来的城市智慧工程师。</p>
          <p>今天，我们的任务是化身'数据建模师'，为即将开通的<strong>长春地铁5号线</strong>构建数据模型，为5号线加入智慧导航系统中做好充分地准备，并最终让我们的程序能进行简单的路线查询模拟。</p>
          <p class="highlight">让我们开启这场智慧城市导航系统的数据建设之旅吧！</p>
        </div>
        <div class="intro-features">
          <div class="feature-item">
            <span class="feature-icon">🚇</span>
            <span class="feature-text">地铁数据建模</span>
          </div>
          <div class="feature-item">
            <span class="feature-icon">🗺️</span>
            <span class="feature-text">智慧导航系统</span>
          </div>
          <div class="feature-item">
            <span class="feature-icon">💡</span>
            <span class="feature-text">路线查询模拟</span>
          </div>
        </div>
      </div>
    </div>

    <div class="login-box">
      <!-- 标题区域 -->
      
      <p class="login-subtitle">学生登录</p>

      <!-- 登录表单 -->
      <el-form :model="form" :rules="rules" ref="loginForm" label-width="80px">
        <!-- 姓名输入 -->
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入您的姓名"></el-input>
        </el-form-item>
        
        <!-- 小组选择 -->
        <el-form-item label="小组" prop="group">
          <el-select v-model="form.group" placeholder="请选择您的小组" style="width: 100%">
            <el-option label="组一" value="1"></el-option>
            <el-option label="组二" value="2"></el-option>
            <el-option label="组三" value="3"></el-option>
            <el-option label="组四" value="4"></el-option>
          </el-select>
        </el-form-item>
        
        
        <!-- 头像选择 -->
        <el-form-item label="头像" prop="avatar">
          <div class="avatar-selector">
            <div 
              v-for="emoji in emojiOptions" 
              :key="emoji"
              :class="['avatar-option', { active: form.avatar === emoji }]"
              @click="form.avatar = emoji"
            >
              {{ emoji }}
            </div>
          </div>
        </el-form-item>
        
        <!-- 登录按钮 -->
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="handleLogin" style="width: 100%">
            {{ loading ? '登录中...' : '登录' }}
          </el-button>
        </el-form-item>
      </el-form>
      
      <!-- 错误提示 -->
      <el-alert
        v-if="error"
        :title="error"
        type="error"
        :closable="false"
        show-icon
        style="margin-top: 15px"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/useUserStore'
import { useStageStore } from '@/store/useStageStore'
import { ElMessage, ElMessageBox } from 'element-plus'

// 获取路由实例
const router = useRouter()
// 获取用户和阶段状态管理
const userStore = useUserStore()
const stageStore = useStageStore()

/**
 * 表单数据
 * 包含用户注册/登录所需的信息
 */
const form = reactive({
  name: '',         // 用户姓名
  group: '',        // 所属小组
  avatar: '😀'      // 默认头像
})

/**
 * 表单验证规则
 * 确保表单数据符合要求
 */
const rules = {
  name: [
    { required: true, message: '请输入您的姓名', trigger: 'blur' },
    { min: 2, max: 10, message: '姓名长度在2到10个字符之间', trigger: 'blur' }
  ],
  group: [
    { required: true, message: '请选择您的小组', trigger: 'change' }
  ],
  avatar: [
    { required: true, message: '请选择您的头像', trigger: 'change' }
  ]
}

/**
 * 头像选项
 * 预设的emoji表情作为用户头像
 */
const emojiOptions = [
  '😀', '😃', '😄', '😁', '😆', 
  '😊', '😎', '🤓', '🧐', '🤩',
  '🥳', '😇', '🙂', '🤔', '🤗'
]

// 表单引用，用于触发表单验证
const loginForm = ref(null)

// 登录状态和错误信息
const loading = computed(() => userStore.loading)
const error = computed(() => userStore.error)

const groupName = (str) => {
  if (str === 'audio' || str === '1' || str === 1) return '组一'
  if (str === 'video' || str === '2' || str === 2) return '组二'
  if (str === 'image' || str === '3' || str === 3) return '组三'
  if (str === 'text' || str === '4' || str === 4) return '组四'
  return '未知组'
}

/**
 * 处理登录逻辑
 * 验证表单，提交登录请求，处理登录结果
 */
const handleLogin = async () => {
  if (!loginForm.value) return
  
  // 表单验证
  await loginForm.value.validate(async (valid) => {
    if (valid) {
      // 弹出确认框让用户再次确认信息
      try {
        await ElMessageBox.confirm(
          `<div style="font-size: 16px;
    line-height: 2;
    border: 1px solid #ccc;
    padding: 5px;
    padding-left: 10px;
    border-radius: 5px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;">
            <div style="font-weight: bold; font-size: 18px; color: #409EFF; margin-bottom: 10px;">请确认您的信息:</div>
            <div><span style="color: #606266;">姓名:</span> ${form.name}</div>
            <div style="font-weight: bold; color: #E6A23C; font-size: 18px;"><span style="color: #606266;">小组:</span> ${ groupName(form.group) }</div>
            <div><span style="color: #606266;">头像:</span> <span style="font-size: 24px;">${form.avatar}</span></div>
            <div style="margin-top: 15px; padding: 10px; background: #FDF6EC; border-radius: 4px; color: #E6A23C;">
              <div style="font-weight: bold;">特别提醒:</div>
              <div>请仔细检查您选择的小组是否正确,</div>
              <div>因为这将决定您接下来的学习内容。</div>
            </div>
          </div>`,
          '确认信息',
          {
            confirmButtonText: '确认无误',
            cancelButtonText: '返回修改',
            type: 'warning',
            dangerouslyUseHTMLString: true,
          }
        )
      } catch (e) {
        return // 用户点击取消,中断登录流程
      }

      // 表单验证通过，调用登录接口
      const success = await userStore.login(form)
      
      if (success) {
        // 登录成功，保存用户信息到本地存储
        localStorage.setItem('userGroup', userStore.userGroup)
        localStorage.setItem('userId', userStore.currentUser.id)
        
        // 获取当前教学阶段
        await stageStore.fetchCurrentStage()
        
        // 初始化Socket监听器
        stageStore.initSocketListeners()
        userStore.initSocketListeners()
        
        // 显示成功提示
        ElMessage.success('登录成功！')
        
        // 根据当前阶段导航到正确的页面
        const stage = stageStore.currentStage
        const group = parseInt(form.group) || form.group
        
        if (stage === 0) {
          // 准备阶段，所有组共享
          router.push({ path: '/preparation' })
        } else if (stage === 1) {
          // 阶段一：每个小组有独立的题目
          router.push({ path: `/group${group}/stage1` })
        } else if (stage === 2 || stage === 3) {
          // 阶段二、三：所有组共享
          router.push({ path: `/all/stage${stage}` })
        } else {
          // 其他阶段，导航到小组特定页面
          router.push({ path: `/group${group}/stage${stage}` })
        }
      }
      // 如果登录失败，错误信息通过userStore.error显示
    }
  })
}
</script>

<style scoped>
/* 课程介绍区域样式 */
.course-intro {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 20px;
  margin-bottom: 30px;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(102, 126, 234, 0.3);
}

.intro-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.intro-title {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 25px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.intro-text {
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 30px;
}

.intro-text p {
  margin-bottom: 12px;
}

.intro-text strong {
  color: #FFE082;
  font-weight: bold;
}

.highlight {
  font-size: 18px;
  font-weight: bold;
  color: #FFE082;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.intro-features {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  padding: 20px;
  border-radius: 12px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.feature-item:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.2);
}

.feature-icon {
  font-size: 32px;
}

.feature-text {
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

/* 标题样式 */
.login-title {
  text-align: center;
  margin-bottom: 5px;
  color: #409eff;
}

.login-subtitle {
  text-align: center;
  margin-bottom: 20px;
  color: #909399;
}

/* 头像选择器样式 */
.avatar-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.avatar-option {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 22px;
  cursor: pointer;
  border: 2px solid transparent;
  background-color: #f5f7fa;
  transition: all 0.2s ease;
}

.avatar-option:hover {
  transform: scale(1.1);
}

.avatar-option.active {
  border-color: #409eff;
  background-color: #ecf5ff;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .course-intro {
    padding: 30px 15px;
    margin-bottom: 20px;
    border-radius: 12px;
  }
  
  .intro-title {
    font-size: 24px;
    margin-bottom: 20px;
  }
  
  .intro-text {
    font-size: 15px;
    line-height: 1.7;
  }
  
  .highlight {
    font-size: 16px;
  }
  
  .intro-features {
    gap: 20px;
  }
  
  .feature-item {
    padding: 15px;
    min-width: 120px;
  }
  
  .feature-icon {
    font-size: 28px;
  }
  
  .feature-text {
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .intro-features {
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }
  
  .feature-item {
    flex-direction: row;
    gap: 12px;
    width: 100%;
    max-width: 200px;
  }
}
</style> 