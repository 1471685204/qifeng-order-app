<!--
  组件：新增 / 编辑商品右侧「APP 实时预览」（从 edit.vue 拆出，保持单文件 ≤ 500 行；逻辑和 12-04 起一致）
  iframe 打开 APP 的 /preview 页，表单改动 0.5 秒后通过 postMessage 发过去（还没保存也能看）
-->
<template>
  <aside class="side">
    <div class="side-h">
      <span>APP 预览</span>
      <span class="tip-line">还没保存也能看；按所选国家显示币种和运费</span>
    </div>
    <!-- 价格档位和国家放一行、同高 32（原来一个 small 一个默认高，上下错位） -->
    <div class="pv-bar">
      <ElRadioGroup v-model="pvLevel"><ElRadioButton value="normal">普通会员价</ElRadioButton><ElRadioButton value="vip">VIP 价</ElRadioButton></ElRadioGroup>
      <ElSelect v-model="pvCountry" style="width: 120px">
        <ElOption v-for="c in qf.s.countries || COUNTRIES" :key="c" :label="c" :value="c" />
      </ElSelect>
    </div>
    <div class="phone"><iframe ref="frameRef" :src="PREVIEW_URL" class="phone-frame" @load="pushPreview" /></div>
    <div class="tip-line" style="margin-top: 6px">预览打不开时，确认 APP 开发服务器（端口 {{ APP_PORT }}）已启动。</div>
  </aside>
</template>

<script setup lang="ts">
  // @ts-nocheck
  import { ref, watch, onBeforeUnmount } from 'vue'
  import { useQfStore, COUNTRIES } from '@/store/modules/qfDemo'

  // form：编辑页表单；pv：品类参数 { 字段名: 值 }；sz：件重尺 { 规格 id: [长, 宽, 高, 克] }；fields：当前品类的参数模板
  const props = defineProps({
    form: { type: Object, required: true },
    pv: { type: Object, required: true },
    sz: { type: Object, required: true },
    fields: { type: Array, default: () => [] }
  })
  const qf = useQfStore()
  // 托管版：APP 的线上链接写在 .env.production 的 VITE_APP_URL；没配置时沿用本机开发地址（同主机名 3000 端口）
  const APP_URL = (import.meta.env.VITE_APP_URL || '').replace(/\/+$/, '')
  const APP_ORIGIN = APP_URL || `${location.protocol}//${location.hostname}:3000`
  const PREVIEW_URL = `${APP_ORIGIN}/#/preview`
  const frameRef = ref()
  const pvLevel = ref('normal')
  // 按哪个国家的客户看：决定币种和运费
  const pvCountry = ref((qf.s.countries || COUNTRIES)[0])
  /** 把当前表单（含未保存的改动）整理成 APP 商品的样子，发给预览 iframe */
  const pushPreview = () => {
    const win = frameRef.value?.contentWindow
    if (!win) return
    const { form, pv, sz } = props
    const p = JSON.parse(JSON.stringify(form))
    const tplNames = props.fields.map((x) => x.name)
    p.params = [...tplNames.map((k) => [k, String(pv[k] ?? '').trim()]), ...(form.params || []).filter(([k]) => !tplNames.includes(k))]
    const ids = p.skus?.length ? p.skus.map((s) => s.id) : ['']
    p.sizes = Object.fromEntries(ids.filter((id) => sz[id]?.slice(0, 3).every((x) => x)).map((id) => [id, sz[id]]))
    if (p.skus?.length) {
      p.priceNormal = Math.min(...p.skus.map((k) => k.priceNormal))
      p.priceVip = Math.min(...p.skus.map((k) => k.priceVip))
    } else delete p.skus
    delete p.ship
    p.spec = (p.skus || []).map((s) => s.name).filter(Boolean).join(' / ')
    if (!p.video?.src) delete p.video
    if (!p.detailImages?.length) delete p.detailImages
    // APP 预览页固定按 id 0 取预览商品；编辑已有商品时也要改成 0，否则预览一直空白
    p.id = 0
    p.name = p.name || '（还没填名称）'
    win.postMessage({ type: 'qf-preview', product: p, level: pvLevel.value, country: pvCountry.value }, '*')
  }
  let pvTimer = 0
  watch([() => props.form, () => props.pv, () => props.sz, pvLevel, pvCountry], () => {
    clearTimeout(pvTimer)
    pvTimer = setTimeout(pushPreview, 500)
  }, { deep: true })
  // APP 预览页准备好后会发 qf-preview-ready，收到就把当前表单推过去（解决 iframe 加载时第一条消息丢失、预览一直空白）
  const onReady = (e) => {
    // 按来源窗口认（不比端口），只认右侧这个预览 iframe
    if (e.source !== frameRef.value?.contentWindow || e.data?.type !== 'qf-preview-ready') return
    pushPreview()
  }
  window.addEventListener('message', onReady)
  onBeforeUnmount(() => { window.removeEventListener('message', onReady); clearTimeout(pvTimer) })
</script>

<style scoped>
  .side { width: 380px; flex: none; position: sticky; top: 0; box-sizing: border-box; padding: var(--qf-sp-4) 20px 20px; background: var(--qf-bg-card); border-radius: var(--qf-r-card); }
  /* 标题 16/600，说明 12 辅助灰常规字重（原来说明也继承了加粗） */
  .side-h { display: flex; flex-direction: column; gap: 2px; margin-bottom: var(--qf-sp-3); color: var(--qf-text-1); font-size: var(--qf-fs-lg); font-weight: 600; }
  .side-h .tip-line { margin-bottom: 0; font-weight: 400; }
  /* 手机外框是设备示意图，深色边框和大圆角保留，不走页面圆角/阴影规则 */
  .phone { width: 340px; height: 640px; margin: 0 auto; border: 8px solid #1d2129; border-radius: 38px; overflow: hidden; background: #fff; box-sizing: border-box; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12); }
  .phone-frame { width: 100%; height: 100%; border: 0; display: block; }
  .pv-bar { display: flex; align-items: center; gap: var(--qf-sp-2); margin-bottom: var(--qf-sp-3); }
  .tip-line { width: 100%; font-size: var(--qf-fs-xs); line-height: 20px; color: var(--qf-text-3); margin-bottom: 8px; }
</style>
