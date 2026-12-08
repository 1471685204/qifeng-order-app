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

/**
 * 写回本地。strict 为 true 时写失败会抛错（patch / reset / syncRates 用），
 * 让 qfSync 把状态置为离线；否则版本号已递增、存储里还是旧数据，下一次轮询会拿旧数据覆盖页面。
 * 首次初始化写失败不抛错，页面仍可用初始数据展示。
 */
function save(db, strict = false) {
  try {
    localStorage.setItem(KEY, JSON.stringify(db))
  } catch (e) {
    if (strict) throw new Error('浏览器存储不可用或已满')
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
    save(db, true)
    return { version: db.version, prev }
  },
  /** 恢复初始演示数据 */
  async reset() {
    const db = load()
    save({ version: db.version + 1, data: seed() }, true)
  },
  /** 立即更新汇率：浏览器直接请求汇率服务，失败时沿用上次的汇率 */
  async syncRates() {
    let rates = null
    let failMsg = ''
    try {
      const curs = autoCurrencies(load().data)
      if (!curs.length) throw new Error('没有自动更新的国家')
      const r = await fetch(`${RATE_API}?base=CNY&quotes=${curs.join(',')}`)
      if (!r.ok) throw new Error(`汇率接口返回 ${r.status}`)
      rates = {}
      ;(await r.json()).forEach((x) => { rates[x.quote] = x.rate })
    } catch (e) {
      failMsg = `更新失败：${e.message}，继续用上次的汇率`
    }
    // 请求期间访客可能改过数据，写之前重新读一次，避免用旧快照覆盖
    const db = load()
    const result = rates
      ? { at: stamp(), ok: true, msg: `已更新 ${applyRates(db.data, rates, stamp())} 个国家` }
      : { at: stamp(), ok: false, msg: failMsg }
    db.data.rateSync = result
    db.version++
    save(db, true)
    return result
  }
}
