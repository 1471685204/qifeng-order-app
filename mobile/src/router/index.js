/**
 * 奇峰机车配件 APP - 路由（P0 demo）
 * 底部 Tab：分类 / 订单库 / 订单 / 我的
 * 守卫：未登录 → 登录页；已登录但未审核 → 待审核页（功能点 6、7）
 */
import { createRouter, createWebHashHistory } from 'vue-router'
import { getToken } from '@/utils/storage'
import { useDemoStore } from '@/stores/demoStore'
import { stateOf } from '../../../shared/qfAccountState.js'

const tab = (title) => ({ title, requiresAuth: true, needApproved: true, keepAlive: false, showTabbar: true })
const page = (title, needApproved = true) => ({ title, requiresAuth: true, needApproved, keepAlive: false, showTabbar: false })
const open = (title) => ({ title, requiresAuth: false, keepAlive: false, showTabbar: false })

const routes = [
  { path: '/', redirect: '/category' },
  { path: '/home', redirect: '/category' },
  { path: '/login', name: 'Login', component: () => import('@/views/login/Login.vue'), meta: open('登录') },
  { path: '/register', name: 'Register', component: () => import('@/views/qf/Register.vue'), meta: open('注册') },
  { path: '/forgot', name: 'Forgot', component: () => import('@/views/qf/Forgot.vue'), meta: open('忘记密码') },
  { path: '/pending', name: 'Pending', component: () => import('@/views/qf/Pending.vue'), meta: page('等待审核', false) },
  { path: '/category', name: 'Category', component: () => import('@/views/qf/Category.vue'), meta: tab('产品分类') },
  { path: '/search', name: 'Search', component: () => import('@/views/qf/Search.vue'), meta: page('搜索') },
  { path: '/product/:id', name: 'Product', component: () => import('@/views/qf/Product.vue'), meta: page('产品详情') },
  { path: '/library', name: 'Library', component: () => import('@/views/qf/Library.vue'), meta: tab('订单库') },
  { path: '/library/:id', name: 'LibraryItem', component: () => import('@/views/qf/LibraryItem.vue'), meta: page('定制加工与出货要求') },
  { path: '/confirm', name: 'Confirm', component: () => import('@/views/qf/Confirm.vue'), meta: page('确认订单') },
  { path: '/address', name: 'Address', component: () => import('@/views/qf/Address.vue'), meta: page('收货地址') },
  { path: '/orders', name: 'Orders', component: () => import('@/views/qf/Orders.vue'), meta: tab('我的订单') },
  { path: '/order/:no', name: 'OrderDetail', component: () => import('@/views/qf/OrderDetail.vue'), meta: page('订单详情') },
  { path: '/profile', name: 'Profile', component: () => import('@/views/qf/Mine.vue'), meta: tab('我的') },
  { path: '/messages', name: 'Messages', component: () => import('@/views/qf/Messages.vue'), meta: page('消息通知') },
  // 对账账单（12-05 财务对账，功能点 38–41、45）：当前欠款、月度对账单、账单、收款记录，只读
  { path: '/bills', name: 'Bills', component: () => import('@/views/qf/Bills.vue'), meta: page('对账账单') },
  // 后台产品编辑页右侧的实时预览，iframe 嵌入；不需要登录（只显示后台发来的那一个产品）
  { path: '/preview', name: 'Preview', component: () => import('@/views/qf/Preview.vue'), meta: { title: '预览', showTabbar: false, keepAlive: false } }
]

// 托管版用 hash 路由：静态托管不一定支持刷新子路径回退到 index.html
const router = createRouter({ history: createWebHashHistory(), routes })

router.beforeEach(async (to) => {
  document.title = `${to.meta.title || ''} - 奇峰机车配件`
  const store = useDemoStore()
  await store.ready // 先从共享接口拉到最新数据（含后台审核结果）再判断
  // 被后台停用的账户（12-07）按没登录处理，刷新时直接回登录页，不先闪进首页
  const logged = !!getToken() && !!store.user && stateOf(store.user) !== 'disabled'
  if (to.meta.requiresAuth && !logged) return { path: '/login', query: { redirect: to.fullPath } }
  if (to.path === '/login' && logged) return store.isApproved ? '/category' : '/pending'
  if (to.meta.needApproved && !store.isApproved) return '/pending'
})

export default router