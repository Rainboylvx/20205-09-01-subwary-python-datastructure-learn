import { createRouter, createWebHashHistory } from 'vue-router'

// 使用懒加载方式导入组件，优化首屏加载速度
// 登录页
const Login = () => import('@/views/Login.vue')


const Stage0 = () => import('@/views/all/Stage0.vue')

// 阶段一：站点建立（所有组共享）
const Stage1 = () => import('@/views/all/Stage1.vue')

// 阶段二：站点管理（所有组共享）  
const Stage2 = () => import('@/views/all/Stage2.vue')

// 阶段三：路线管理（所有组共享）
const Stage3 = () => import('@/views/all/Stage3.vue')

const Stage4 = () => import('@/views/all/Stage4.vue')

// 所有小组都使用 all 目录下的 stage 文件
// 移除了各个小组独立的 stage 文件导入

// 管理员页面
const Admin = () => import('@/views/admin/admin.vue')

// 路由配置
const routes = [
  // 登录页路由
  {
    path: '/',
    name: 'Login',
    component: Login,
    meta: { requiresAuth: false } // 此页面不需要登录即可访问
  },
  // 管理员页面
  {
    path: '/admin',
    name: 'Admin',
    component: Admin,
    meta: { requiresAuth: false, isAdmin: true } // 管理员页面，不需要常规用户认证
  },
  // 准备阶段（所有组共享）
  {
    path: '/all/stage0',
    name: 'Stage0',
    component: Stage0,
    meta: { requiresAuth: true, stage: 0 } // 需要登录，阶段0
  },
  // 阶段一：站点建立（所有组共享）
  {
    path: '/all/stage1',
    name: 'Stage1',
    component: Stage1,
    meta: { requiresAuth: true, stage: 1 } // 需要登录，阶段1
  },
  // 阶段二：站点管理（所有组共享）
  {
    path: '/all/stage2',
    name: 'Stage2',
    component: Stage2,
    meta: { requiresAuth: true, stage: 2 } // 需要登录，阶段2
  },
  // 阶段三：路线管理（所有组共享）
  {
    path: '/all/stage3',
    name: 'Stage3',
    component: Stage3,
    meta: { requiresAuth: true, stage: 3 } // 需要登录，阶段3
  },
  {
    path: '/all/stage4',
    name: 'stage4',
    component: Stage4,
    meta: { requiresAuth: true, stage: 4 } // 需要登录，阶段4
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
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 始终滚动到顶部
    return { top: 0 }
  }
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
    const userGroup = parseInt(localStorage.getItem('userGroup'))
    if (userGroup && userGroup !== to.meta.group) {
      // 用户组不匹配，重定向到对应组的正确阶段页面
      const stage = to.meta.stage
      next({ path: `/group${userGroup}/stage${stage}` })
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