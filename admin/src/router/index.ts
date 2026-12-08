import type { App } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { staticRoutes } from './routes/staticRoutes'
import { asyncRoutes } from './routes/asyncRoutes'
import { configureNProgress } from './utils/utils'
import { setupBeforeEachGuard } from './guards/beforeEach'
import { setupAfterEachGuard } from './guards/afterEach'

// Mock 模式：合并静态路由和异步路由
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const allRoutes = USE_MOCK ? [...staticRoutes, ...asyncRoutes] : staticRoutes

// 创建路由实例
export const router = createRouter({
  // 托管版用 hash 路由：静态托管不一定支持刷新子路径回退到 index.html
  history: createWebHashHistory(),
  routes: allRoutes as any
})

// 初始化路由
export function initRouter(app: App<Element>): void {
  configureNProgress() // 顶部进度条
  setupBeforeEachGuard(router) // 路由前置守卫
  setupAfterEachGuard(router) // 路由后置守卫
  app.use(router)
}

// 主页路径，留空则自动跳转到菜单第一个有效路径
export const HOME_PAGE_PATH = ''
