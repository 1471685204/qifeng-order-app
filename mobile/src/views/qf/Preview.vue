<!--
  页面：后台「新增 / 编辑产品」右侧的实时预览（不对客户开放，不需要登录）
  后台用 postMessage 发 { type: 'qf-preview', product, level } 过来，这里存进 store.preview，
  再用产品详情页 Product.vue 渲染（id 固定 0）；加入订单库等按钮在预览模式下只提示，不真的操作
-->
<template>
  <Product v-if="store.preview.product" preview />
  <div v-else class="wait">等待后台发送产品数据…</div>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { useDemoStore } from '@/stores/demoStore'
import Product from './Product.vue'

const store = useDemoStore()
// 只接受嵌住本页的后台窗口发来的消息，其他来源一律忽略
const onMsg = (e) => {
  // 只认嵌住本页的那个后台窗口。托管版后台和 APP 是两个不同域名，不再比主机名；
  // 消息只用来在预览里显示商品，不涉及数据写入
  if (e.source !== window.parent) return
  if (e.data?.type !== 'qf-preview' || !e.data.product) return
  store.preview.level = e.data.level === 'vip' ? 'vip' : 'normal'
  store.preview.country = e.data.country || ''
  store.preview.product = e.data.product
}
// 页面加载完才开始监听，后台在 iframe load 时发的第一条可能早到、收不到；
// 所以准备好后主动告诉后台「我好了」，后台收到再把当前表单发过来
onMounted(() => {
  window.addEventListener('message', onMsg)
  window.parent?.postMessage({ type: 'qf-preview-ready' }, '*')
})
onBeforeUnmount(() => window.removeEventListener('message', onMsg))
</script>

<style scoped>
.wait { padding: 80px 24px; text-align: center; color: var(--text-tertiary); font-size: 12px; }
</style>
