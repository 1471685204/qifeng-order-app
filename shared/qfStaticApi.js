/**
 * 静态托管版的数据接口（替代开发服务器上的 /qf-api）
 *
 * 线上没有后端：初始数据取 seed()，访客的修改存在浏览器 localStorage。
 * 不同访客之间互不影响。
 * APP 和后台是两个链接（不同来源），localStorage 不互通，所以线上两端的数据各自独立，
 * 后台改了商品、审核了订单，APP 里看不到（只有部署在同一来源下才会共用一份）。
 */
import { seed, SCHEMA } from './qfSeed.js'
import { autoCurrencies, applyRates, RATE_API } from './qfRegions.js'

const KEY = 'qf-static-db'

/** 读本地数据；没有、损坏、或初始数据格式比本次部署的旧，就用初始演示数据 */
function load() {
  try {
    const db = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (db && db.data && db.version && (db.data.schema || 0) >= SCHEMA) return db
  } catch (e) {
    // 数据损坏，走下面的初始化
  }
  return save({ version: 1, data: seed() })
}

/** 写回本地；容量满了时只保留内存里的这一份，不让页面报错 */
function save(db) {
  try {
    localStorage.setItem(KEY, JSON.stringify(db))
  } catch (e) {
    // 存储不可用（隐私模式、容量满），本次会话内的数据仍可用
  }
  return db
}

const stamp = () => {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

/** 与 qfSync.js 里 api 同形的静态实现 */
export const staticApi = {
  /** 读取接口：/db 返回全部数据，/version 只返回版本号 */
  async get(p) {
    const db = load()
    return p === '/version' ? { version: db.version } : db
  },
  /** 按顶层字段合并更新，返回 { version, prev } */
  async patch(patch) {
    const db = load()
    const prev = db.version
    Object.assign(db.data, patch)
    db.version = prev + 1
    save(db)
    return { version: db.version, prev }
  },
  /** 恢复初始演示数据 */
  async reset() {
    const db = load()
    save({ version: db.version + 1, data: seed() })
  },
  /** 立即更新汇率：浏览器直接请求汇率服务，失败时沿用上次的汇率 */
  async syncRates() {
    const db = load()
    let result
    try {
      const curs = autoCurrencies(db.data)
      if (!curs.length) throw new Error('没有自动更新的国家')
      const r = await fetch(`${RATE_API}?base=CNY&quotes=${curs.join(',')}`)
      if (!r.ok) throw new Error(`汇率接口返回 ${r.status}`)
      const rates = {}
      ;(await r.json()).forEach((x) => { rates[x.quote] = x.rate })
      const n = applyRates(db.data, rates, stamp())
      result = { at: stamp(), ok: true, msg: `已更新 ${n} 个国家` }
    } catch (e) {
      result = { at: stamp(), ok: false, msg: `更新失败：${e.message}，继续用上次的汇率` }
    }
    db.data.rateSync = result
    db.version++
    save(db)
    return result
  }
}
