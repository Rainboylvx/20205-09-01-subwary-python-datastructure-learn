import { createRouter, createWebHashHistory } from 'vue-router'

// 使用懒加载方式导入组件，优化首屏加载速度
// 登录页
const Login = () => import('@/views/Login.vue')

// 所有组共享的阶段页面
const AllStage1 = () => import('@/views/all/Stage1.vue')
const AllStage5 = () => import('@/views/all/Stage5.vue')

// 声音组的阶段页面
const AudioStage2 = () => import('@/views/audio/Stage2.vue')
const AudioStage3 = () => import('@/views/audio/Stage3.vue')
const AudioStage4 = () => import('@/views/audio/Stage4.vue')

// 路由配置
const routes = [
  // 登录页路由
  {
    path: '/',
    name: 'Login',
    component: Login,
    meta: { requiresAuth: false } // 此页面不需要登录即可访问
  },
  // 所有组共享的阶段1（介绍信息编码概念）
  {
    path: '/all/stage1',
    name: 'AllStage1',
    component: AllStage1,
    meta: { requiresAuth: true, stage: 1 } // 需要登录，并且是阶段1
  },
  // 所有组共享的阶段5（总结与汇报）
  {
    path: '/all/stage5',
    name: 'AllStage5',
    component: AllStage5,
    meta: { requiresAuth: true, stage: 5 } // 需要登录，并且是阶段5
  },
  // 声音组的阶段2（声音编码基础）
  {
    path: '/audio/stage2',
    name: 'AudioStage2',
    component: AudioStage2,
    meta: { requiresAuth: true, stage: 2, group: 'audio' } // 需要登录，是阶段2，仅声音组可访问
  },
  // 声音组的阶段3（声音编码探究实验）
  {
    path: '/audio/stage3',
    name: 'AudioStage3',
    component: AudioStage3,
    meta: { requiresAuth: true, stage: 3, group: 'audio' } // 需要登录，是阶段3，仅声音组可访问
  },
  // 声音组的阶段4（声音编码应用案例）
  {
    path: '/audio/stage4',
    name: 'AudioStage4',
    component: AudioStage4,
    meta: { requiresAuth: true, stage: 4, group: 'audio' } // 需要登录，是阶段4，仅声音组可访问
  },
  // 未匹配路径重定向到登录页
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHashHistory(), // 使用hash模式，适合部署在任何环境
  routes
})

// 导航守卫：在路由跳转前进行权限验证
router.beforeEach((to, from, next) => {
  // 检查用户是否已登录（通过localStorage中是否有token判断）
  const isLoggedIn = !!localStorage.getItem('token')
  // 检查目标路由是否需要认证
  const requiresAuth = to.meta.requiresAuth !== false

  if (requiresAuth && !isLoggedIn) {
    // 需要登录但未登录，重定向到登录页
    next({ name: 'Login' })
  } else if (to.meta.group) {
    // 检查用户是否属于正确的组（路由有组限制时）
    const userGroup = localStorage.getItem('userGroup')
    if (userGroup && userGroup !== to.meta.group) {
      // 用户组不匹配，重定向到对应组的正确阶段页面
      const stage = to.meta.stage
      next({ path: `/${userGroup}/stage${stage}` })
    } else {
      // 通过验证，允许访问
      next()
    }
  } else {
    // 不需要特殊权限，或已通过验证，允许访问
    next()
  }
})

export default router 