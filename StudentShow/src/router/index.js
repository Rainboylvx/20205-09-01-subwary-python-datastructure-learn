import { createRouter, createWebHashHistory } from 'vue-router'

// 使用懒加载方式导入组件，优化首屏加载速度
// 登录页
const Login = () => import('@/views/Login.vue')

// 准备阶段（所有组共享）
const PreparationStage = () => import('@/views/all/PreparationStage.vue')

// 阶段一：站点建立（所有组共享）
const Stage1 = () => import('@/views/all/Stage1.vue')

// 阶段二：站点管理（所有组共享）  
const Stage2 = () => import('@/views/all/Stage2.vue')

// 阶段三：路线管理（所有组共享）
const Stage3 = () => import('@/views/all/Stage3.vue')

// 小组1的页面
const Group1Stage1 = () => import('@/views/group1/Stage1.vue')
const Group1Stage2 = () => import('@/views/group1/Stage2.vue')
const Group1Stage3 = () => import('@/views/group1/Stage3.vue')

// 小组2的页面
const Group2Stage1 = () => import('@/views/group2/Stage1.vue')
const Group2Stage2 = () => import('@/views/group2/Stage2.vue')
const Group2Stage3 = () => import('@/views/group2/Stage3.vue')

// 小组3的页面
const Group3Stage1 = () => import('@/views/group3/Stage1.vue')
const Group3Stage2 = () => import('@/views/group3/Stage2.vue')
const Group3Stage3 = () => import('@/views/group3/Stage3.vue')

// 小组4的页面
const Group4Stage1 = () => import('@/views/group4/Stage1.vue')
const Group4Stage2 = () => import('@/views/group4/Stage2.vue')
const Group4Stage3 = () => import('@/views/group4/Stage3.vue')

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
    path: '/preparation',
    name: 'PreparationStage',
    component: PreparationStage,
    meta: { requiresAuth: true, stage: 0 } // 需要登录，准备阶段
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
  
  // 小组1的阶段页面
  {
    path: '/group1/stage1',
    name: 'Group1Stage1',
    component: Group1Stage1,
    meta: { requiresAuth: true, stage: 1, group: 1 } // 需要登录，阶段1，仅小组1可访问
  },
  {
    path: '/group1/stage2',
    name: 'Group1Stage2',
    component: Group1Stage2,
    meta: { requiresAuth: true, stage: 2, group: 1 } // 需要登录，阶段2，仅小组1可访问
  },
  {
    path: '/group1/stage3',
    name: 'Group1Stage3',
    component: Group1Stage3,
    meta: { requiresAuth: true, stage: 3, group: 1 } // 需要登录，阶段3，仅小组1可访问
  },
  
  // 小组2的阶段页面
  {
    path: '/group2/stage1',
    name: 'Group2Stage1',
    component: Group2Stage1,
    meta: { requiresAuth: true, stage: 1, group: 2 } // 需要登录，阶段1，仅小组2可访问
  },
  {
    path: '/group2/stage2',
    name: 'Group2Stage2',
    component: Group2Stage2,
    meta: { requiresAuth: true, stage: 2, group: 2 } // 需要登录，阶段2，仅小组2可访问
  },
  {
    path: '/group2/stage3',
    name: 'Group2Stage3',
    component: Group2Stage3,
    meta: { requiresAuth: true, stage: 3, group: 2 } // 需要登录，阶段3，仅小组2可访问
  },
  
  // 小组3的阶段页面
  {
    path: '/group3/stage1',
    name: 'Group3Stage1',
    component: Group3Stage1,
    meta: { requiresAuth: true, stage: 1, group: 3 } // 需要登录，阶段1，仅小组3可访问
  },
  {
    path: '/group3/stage2',
    name: 'Group3Stage2',
    component: Group3Stage2,
    meta: { requiresAuth: true, stage: 2, group: 3 } // 需要登录，阶段2，仅小组3可访问
  },
  {
    path: '/group3/stage3',
    name: 'Group3Stage3',
    component: Group3Stage3,
    meta: { requiresAuth: true, stage: 3, group: 3 } // 需要登录，阶段3，仅小组3可访问
  },
  
  // 小组4的阶段页面
  {
    path: '/group4/stage1',
    name: 'Group4Stage1',
    component: Group4Stage1,
    meta: { requiresAuth: true, stage: 1, group: 4 } // 需要登录，阶段1，仅小组4可访问
  },
  {
    path: '/group4/stage2',
    name: 'Group4Stage2',
    component: Group4Stage2,
    meta: { requiresAuth: true, stage: 2, group: 4 } // 需要登录，阶段2，仅小组4可访问
  },
  {
    path: '/group4/stage3',
    name: 'Group4Stage3',
    component: Group4Stage3,
    meta: { requiresAuth: true, stage: 3, group: 4 } // 需要登录，阶段3，仅小组4可访问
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