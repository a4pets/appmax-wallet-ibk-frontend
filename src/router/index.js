import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/dashboard'
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/Login.vue')
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('../views/Register.vue')
    },
    {
      path: '/accounts',
      name: 'AccountsList',
      component: () => import('../views/AccountsList.vue')
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('../views/Dashboard.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/deposit',
      name: 'Deposit',
      component: () => import('../views/Deposit.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/withdraw',
      name: 'Withdraw',
      component: () => import('../views/Withdraw.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/transfer',
      name: 'Transfer',
      component: () => import('../views/Transfer.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/statement',
      name: 'Statement',
      component: () => import('../views/Statement.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('../views/Profile.vue'),
      meta: { requiresAuth: true }
    }
  ]
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else if ((to.path === '/login' || to.path === '/register') && token) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router
