/**
 * 奇峰机车配件 - 5 个品类的演示商品清单（名称、规格按 1688 同类商品的写法编写，价格为演示数值）
 * 每个品类 4 个商品，顺序对应货号 QF-XX-001 ~ 004；点火器前 2 个会被 qfDemoProducts.js 的完整商品覆盖
 * 同一品类的参数项相同，只是数值不同
 */

/**
 * 整流器参数项：字段固定，值按商品填写；值为空字符串时详情页不显示该项（后台没填就不展示）
 * 字段参照 1688 同类商品整理；品牌、型号、货号在商品本身字段里，件重尺见 DETAIL_EXTRA
 */
const RE_KEYS = ['额定电压', '调节电压', '电压', '功率', '线数', '用途', '适用车型', '配件编号', '颜色', '重量', '加工定制']
/** 整流器各商品的参数值，下标对应 CATALOG.整流器 的商品顺序，顺序对应 RE_KEYS */
const RE_VALUES = [
  ['14~15V', '14.5V', '14.5V', '120W', '5 线', '整流稳压', 'Honda SH125 2005-2012', '31600-KTF-641', '黑色', '315克', '是'],
  ['14~15V', '14.5V', '14.5V', '80W', '5 线 / 4 线', '整流稳压', 'GY6 125 / GY6 150', 'RE-GY6-01', '黑色', '110克', '是'],
  ['14V', '14.5V', '14V', '50W', '4 线', '整流稳压', 'CG125 / GN125', 'RE-CG125-4P', '黑色', '95克', '是'],
  ['14~15V', '14.5V', '14.5V', '100W', '5 线 / 6 线', '整流稳压', 'Yamaha YBR125', '5VL-81960-00', '银色', '180克', '是']
]

/**
 * 继电器参数项：字段照 1688 商品属性整理，品牌、型号、货号在商品本身字段里；值为空字符串时详情页不显示
 * 卖家后台信息（下游平台、销售地区、自有品牌、跨境专供、专利）不展示；有长宽高的商品件重尺见 DETAIL_EXTRA
 */
const RL_KEYS = ['用途', '适用车型', '配件编号', '材质', '尺寸', '重量', '加工定制']
/** 继电器各商品的参数值，下标对应 CATALOG.继电器 的商品顺序，顺序对应 RL_KEYS */
const RL_VALUES = [
  // KTM 的配件编号就是型号 58211058000，详情页「型号」已显示，这里留空避免重复
  ['启动继电器', 'KTM 250 / 350 / 450 / 505 SXF、XCF', '', '黄铜', '', '140克', '否'],
  ['启动继电器', 'Sea-Doo Wake、Challenger、Explorer、Islandia、Speedster', '', '', '78×58×67mm', '', '是'],
  ['启动继电器', 'Yamaha YFM660、350 Bruin、Raptor、400 Big Bear、450 Kodiak、Wolverine', '4DN-81940-00-00 / 4BH-81940-00-00', '', '', '300克', '是'],
  ['电路控制', '通用', '', '', '', '', '是']
]

/**
 * 闪光器参数项：字段照 1688 商品属性整理；品牌、货号是供货商的，不用；卖家后台信息不展示；值为空字符串时详情页不显示
 * 1688 的「适用车型」填的是型号/电压，这里统一写「通用」
 */
const FL_KEYS = ['用途', '适用车型', '电压', '功率', '尺寸', '颜色', '重量', '加工定制']
/** 闪光器各商品的参数值，下标对应 CATALOG.闪光器 的商品顺序，顺序对应 FL_KEYS */
const FL_VALUES = [
  // 巴西三针 / 二针合成一个商品，两个规格外观、尺寸、重量相同；1688 没写电压，按标题补 12V
  ['摩托车改装', '通用', '12V', '', '30×29×65mm', '', '38克', '是'],
  ['摩托车闪光器', '通用', '12V', '10~100W', '直径30×45mm', '蓝色', '19克', '是']
]

/**
 * 高压包参数项：字段照 1688 商品属性整理；品牌、货号、卖家后台信息不展示；值为空字符串时详情页不显示
 * 型号有多个编号的，主编号放「型号」，其余放「配件编号」；有长宽高的重量在件重尺里，只有重量的放「重量」
 */
const HC_KEYS = ['用途', '适用车型', '发动机缸数', '配件编号', '电压', '点火方式', '尺寸', '颜色', '重量', '加工定制', '是否跨境出口']
/** 高压包各商品的参数值，下标对应 CATALOG.高压包 的商品顺序，顺序对应 HC_KEYS */
const HC_VALUES = [
  ['', '庞巴迪 Sea-Doo 游艇 / GTX', '3 缸', '296000307 / 290664020', '', '', '', '', '', '是'],
  // 1688 型号只写了 GY6、适用车型只写了摩托车，按三个规格改写（用户 2026-12-02 定）
  // 「是否跨境出口」放最后一项，其他商品 1688 没给，行里不写，取值时按空处理
  ['', 'JH70 / CG125 / GY6 125', '单缸', '', '', '', '', '', '', '否', '否'],
  ['', 'LT50', '单缸', '', '', '', '', '', '140克', '否'],
  // 三个编号按同一零件的通用编号处理
  ['', 'Kawasaki', '单缸', '21171-7042 / 21171-7041', '', '', '', '', '250克', '否'],
  // 1688 功率写的是「------」，不填
  ['摩托车点火线圈', 'GY6-125 / 豪迈125', '', '', '12V', '电容式', '56mm', '黑色', '', '是']
]

/**
 * 品类参数项：同一品类字段相同，值按商品填写
 * @type {Record<string, (v: string, i?: number) => Array<[string, string]>>}
 */
export const CATEGORY_PARAMS = {
  // 点火器照 1688 商品属性：不要跨境信息，也不要「点火方式」（参考商品里没有这项），重量放在尺寸表里
  点火器: () => [
    ['加工定制', '是'],
    ['可燃物质', '汽油'],
    ['适用场景', '摩托车'],
    ['包装方式', '中性白色纸盒'],
    ['材质', '电路板、电子元件、塑料、插头插件、环氧树脂']
  ],
  // 整流器按 RE_KEYS 输出全部字段；没有对应参数值的商品只给线数。空值由详情页过滤掉，不显示
  整流器: (v, i) => {
    const vals = RE_VALUES[i]
    return vals ? RE_KEYS.map((k, j) => [k, vals[j] || '']) : [['线数', v]]
  },
  // 继电器按 RL_KEYS 输出全部字段，不再显示额定电流、额定电压（1688 参考商品里没有）；空值由详情页过滤掉
  继电器: (v, i) => {
    const vals = RL_VALUES[i]
    return vals ? RL_KEYS.map((k, j) => [k, vals[j] || '']) : [['用途', v]]
  },
  // 闪光器按 FL_KEYS 输出全部字段，去掉原来的适用灯型、是否跨境出口；空值由详情页过滤掉
  闪光器: (v, i) => {
    const vals = FL_VALUES[i]
    return vals ? FL_KEYS.map((k, j) => [k, vals[j] || '']) : [['用途', '转向灯闪光'], ['电压', '12V']]
  },
  // 高压包按 HC_KEYS 输出全部字段，去掉原来的线圈材料、输出电压（1688 上没有）；是否跨境出口只在 1688 给了的商品上填；空值由详情页过滤掉
  高压包: (v, i) => {
    const vals = HC_VALUES[i]
    return vals ? HC_KEYS.map((k, j) => [k, vals[j] || '']) : [['用途', '点火线圈']]
  }
}

/** 只有「是 / 否」两个值的字段，模板里做成下拉 */
const YES_NO = ['加工定制', '是否跨境出口']
/**
 * 把字段名列表转成品类参数模板。字段名照上面各品类的 KEYS，不新增字段；
 * 现有值里已经带了单位（如「315克」「120W」），所以初始模板不填单位
 * @param {string[]} keys 字段名
 * @returns {Array<{name: string, type: 'text'|'number'|'select', options: string[], unit: string, required: boolean}>}
 */
const tpl = (keys) =>
  keys.map((name) => ({ name, type: YES_NO.includes(name) ? 'select' : 'text', options: YES_NO.includes(name) ? ['是', '否'] : [], unit: '', required: false }))

/**
 * 适配车型改成通用字段（product.models，后台产品编辑页填），模板里不再放；
 * 各品类 KEYS 里的「适用车型」保留，只为和 VALUES 下标对齐，旧值留在 params 里不显示
 */
// 「加工定制」也改成通用字段 product.customizable（是 / 否开关，2026-12-04 用户要求），初始值由 qfSeed.js 从参数值迁移
// 「是否跨境出口」用户 2026-12-04 定删除（客户都是外贸，没有区分作用），模板和详情页都不显示
export const MOVED_TO_COMMON = ['适用车型', '加工定制', '是否跨境出口', '包装方式']
const tplOf = (keys) => tpl(keys.filter((k) => !MOVED_TO_COMMON.includes(k)))
/** 品类参数模板初始值：写进 db.json 的 categoryTemplates，之后在后台「分类维护」里改 */
export const CATEGORY_TEMPLATES = {
  点火器: tplOf(CATEGORY_PARAMS.点火器().map((r) => r[0])),
  整流器: tplOf(RE_KEYS),
  继电器: tplOf(RL_KEYS),
  闪光器: tplOf(FL_KEYS),
  高压包: tplOf(HC_KEYS)
}

/**
 * 详情页补充字段（点火器、继电器、闪光器、高压包）：类型、件重尺 [长 cm, 宽 cm, 高 cm, 重量 g]，下标对应 CATALOG 里的商品顺序；type 可省略，详情页回退显示品类
 * 数值照 1688 参考商品；点火器前 2 个由 qfDemoProducts.js 的完整商品提供，这里留空
 */
const DETAIL_EXTRA = {
  点火器: [null, null, { type: '电子点火器', size: [15, 9, 5, 450] }, { type: '摩托车点火器', size: [10, 10, 3, 170] }],
  // 继电器只有 Sea-Doo 这个有长宽高；其余只有重量，放在参数「重量」里
  继电器: [null, { size: [7, 7, 7, 130] }, null, null],
  // 闪光器：巴西二针 1688 件重尺（4×3.5×5.2）和 6-12V 通用的一样，疑似复制错，按三针 4×4×7 填（用户 2026-12-02 定）
  闪光器: [{ size: [4, 4, 7, 38] }, { size: [4, 3.5, 5.2, 19] }, null, null],
  // 高压包：② 三个规格重量不同，用 sizes 按规格顺序分别给；③ 只有类型，④ 只有重量（放在参数里），都不带件重尺
  高压包: [
    { size: [15, 10, 5, 300] },
    { type: '高压包', sizes: [[10, 6, 5.5, 200], [10, 6, 5.5, 180], [10, 6, 5.5, 130]] },
    { type: '点火线圈' },
    null,
    { size: [10.5, 7.5, 5.8, 137] }
  ]
}

/**
 * 商品实拍图（下标对应 CATALOG 里的商品顺序）：images 主图、video 主图视频、skuImgs 各规格图
 * 整流器第 1 个（Honda SH125）用用户提供的 5 张实拍图；视频本身后续再做，暂借点火器视频，只换封面
 * 继电器第 1 个（KTM 启动继电器）用用户提供的 4 张实拍图；没有单独封面，暂用第 1 张实拍图当视频封面
 */
const MEDIA = {
  整流器: [{
    images: ['re_m1.jpg', 're_m2.jpg', 're_m3.jpg', 're_m4.jpg', 're_m5.jpg'],
    video: { src: 'ig_video.mp4', poster: 're_poster.jpg' },
    skuImgs: ['re_m1.jpg']
  }],
  继电器: [{
    images: ['rl_m1.jpg', 'rl_m2.jpg', 'rl_m3.jpg', 'rl_m4.jpg'],
    video: { src: 'ig_video.mp4', poster: 'rl_m1.jpg' },
    skuImgs: ['rl_m1.jpg']
  }],
  闪光器: [{
    images: ['fl_m1.jpg', 'fl_m2.jpg', 'fl_m3.jpg', 'fl_m4.jpg', 'fl_m5.jpg'],
    video: { src: 'ig_video.mp4', poster: 'fl_m1.jpg' },
    skuImgs: ['fl_m1.jpg']
  }],
  // 高压包第 1 个：3 张实拍主图；视频截图裁掉底部播放条后做封面
  高压包: [{
    images: ['hc_m1.jpg', 'hc_m2.jpg', 'hc_m3.jpg'],
    video: { src: 'ig_video.mp4', poster: 'hc_poster.jpg' },
    skuImgs: ['hc_m1.jpg']
  }]
}

/**
 * 12-08 用户补的商品主图（每个一张）。下标同 MEDIA：对应 CATALOG 里该品类第几个商品（从 0 起）
 * 点火器 2 = QF-IG-003、3 = QF-IG-004；整流器 1 = QF-RE-002；继电器 3 = QF-RL-004；高压包 1 = QF-HC-002
 * QF-IG-002 是完整演示商品，它的新主图在 qfDemoProducts.js 的 gy6Kit 里加
 */
const NEW_PHOTOS = {
  点火器: { 2: 'QF-IG-003_1.jpg', 3: 'QF-IG-004_1.jpg' },
  整流器: { 1: 'QF-RE-002_1.jpg' },
  继电器: { 3: 'QF-RL-004_1.jpg' },
  高压包: { 1: 'QF-HC-002_1.jpg' }
}

/**
 * 取商品的实拍图，路径补成 /demo/ 开头
 * @param {string} c 品类
 * @param {number} i 商品在品类里的下标
 * @returns {{images?: string[], video?: {src: string, poster: string}, skuImgs?: string[]}} 没有实拍图时返回空对象
 */
export function catalogMedia(c, i) {
  const m = MEDIA[c]?.[i]
  const D = '/demo/'
  // 12-08 用户补的单张主图（文件名 = 货号_1.jpg）：没有整套实拍图的商品用它当唯一主图（不再放彩色占位块）
  if (!m) return NEW_PHOTOS[c]?.[i] ? { images: [D + NEW_PHOTOS[c][i]] } : {}
  return {
    images: m.images.map((f) => D + f),
    video: { src: D + m.video.src, poster: D + m.video.poster },
    skuImgs: m.skuImgs.map((f) => D + f)
  }
}

/**
 * 取商品的详情补充字段：size 为各规格共用的件重尺，sizes 按规格顺序分别给；两者都没有时只返回类型
 * @param {string} c 品类
 * @param {number} i 商品在品类里的下标
 * @param {Array<{id: string}>} skus 规格列表
 * @returns {{type?: string, sizes?: Record<string, number[]>}} 没有补充字段时返回空对象
 */
export function detailExtra(c, i, skus) {
  const ex = DETAIL_EXTRA[c]?.[i]
  if (!ex) return {}
  // 没有类型时不生成 type 属性，详情页回退显示品类
  const base = ex.type ? { type: ex.type } : {}
  if (!ex.size && !ex.sizes) return base
  // 无规格商品没有规格 id，件重尺挂在空串键上，详情页按商品级显示一行
  if (!skus.length) {
    const sz = ex.size || ex.sizes?.[0]
    return sz ? { ...base, sizes: { '': [...sz] } } : base
  }
  // 规格自己有件重尺的优先用自己的，否则用共用的；都没有的规格不出现在件重尺表里；sizes 比规格多的部分忽略
  const pairs = skus.flatMap((s, k) => {
    const sz = ex.sizes?.[k] || ex.size
    return sz ? [[s.id, [...sz]]] : []
  })
  return { ...base, sizes: Object.fromEntries(pairs) }
}

/**
 * 商品条目：[名称, 型号, 适用车型, 规格摘要, 规格列表 [[规格名, 普通价]] 或单个数字（数字 = 无规格单价）, 品类参数第 1 项的值]
 * @type {Record<string, Array<[string, string, string[], string, Array<[string, number]> | number, string]>>}
 */
export const CATALOG = {
  点火器: [
    ['摩托车点火器 CDI 直流 / 交流', 'CDI-GY6 / CG125 系列', ['GY6125', 'CG125'], '', [['GY6125 万能直流', 8.2]], 'CDI 电容放电'],
    ['GY6 50-150cc 点火系统套件', 'GY6-KIT', ['GY6 125'], '', [['GY6 五件套', 28]], 'CDI 电容放电'],
    ['摩托车点火器适用 Mercury 6-20 HP Outboard Switch Box 855713A4', '855713A4', ['Mercury 6-20HP 舷外机'], '855713A4', [['855713A4', 150]], '电子点火（CDI）'],
    ['CG125 摩托车 CDI 点火器 5 针', 'CDI-CG125', ['CG125', 'GN125'], '5 针', [['5 针直流', 6.5], ['5 针交流', 5.2]], 'CDI 电容放电']
  ],
  // 整流器：有实拍图的 Honda SH125 放第 1 个
  整流器: [
    // 适配车型带上年份（原来只写在品类参数「适用车型」里，现在改由通用字段显示）
    ['摩托车整流器适用 Honda SH125 2005-2012 OE：31600-KTF-641', '31600-KTF-641', ['Honda SH125 2005-2012'], '31600-KTF-641', [['31600-KTF-641', 38]], '5 线'],
    ['GY6 摩托车整流器 全波 / 半波', 'RE-GY6', ['GY6 125', 'GY6 150'], '5 线 / 4 线', [['5 线全波', 9], ['4 线半波', 7.5]], '5 线 / 4 线'],
    ['CG125 整流调压器 4 线', 'RE-CG125', ['CG125', 'GN125'], '4 线', [['4 线', 6.8]], '4 线'],
    ['YBR125 整流稳压器 5 线 / 6 线插头', 'RE-YBR125', ['Yamaha YBR125'], '5 线 / 6 线', [['5 线插头', 12], ['6 线插头', 13.5]], '5 线 / 6 线']
  ],
  // 继电器：前 3 个照 1688 商品属性（KTM 有实拍图）；无规格，规格位直接写单价（演示值），详情页显示库存、填数量加购
  继电器: [
    ['摩托车继电器启动继电器适用于 KTM 250 350 450 505 SXF XCF', '58211058000', ['KTM 250 SXF', 'KTM 350 SXF', 'KTM 450 SXF', 'KTM 505 SXF', 'KTM XCF'], '58211058000', 12, '启动继电器'],
    ['启动继电器适用 Sea-Doo 水上摩托 Wake Challenger Explorer Islandia Speedster', 'ZF-MTT-001', ['Sea-Doo Wake', 'Sea-Doo Challenger', 'Sea-Doo Explorer', 'Sea-Doo Islandia', 'Sea-Doo Speedster'], 'ZF-MTT-001', 45, '启动继电器'],
    ['启动继电器适用 Yamaha YFM660 Raptor Bruin Big Bear Kodiak Wolverine 4SV-81940-00-00', '4SV-81940-00-00', ['Yamaha YFM660', 'Yamaha Raptor', 'Yamaha Bruin 350', 'Yamaha Big Bear 400', 'Yamaha Kodiak 450', 'Yamaha Wolverine'], '4SV-81940-00-00', 28, '启动继电器'],
    ['通用 12V 4 脚继电器 30A / 40A', 'RL-4P', ['通用'], '4 脚', [['30A', 3.2], ['40A', 3.8]], '电路控制']
  ],
  闪光器: [
    // 前 2 个照 1688 商品属性：巴西三针 / 二针合成一个商品（实拍图是三针，放第 1 个规格）；6-12V 通用无规格，规格位直接写单价（演示值）
    ['摩托车闪光器 12V 巴西三针 / 二针 闪光继电器 转向灯控制器 Flasher', '12V巴西三针 / 12V巴西二针', ['通用'], '三针 / 二针', [['三针', 3.2], ['二针', 2.8]], ''],
    ['摩托车闪光器 6-12V 通用 10~100W 蓝色', '6-12V通用', ['通用'], '6-12V 通用', 4.5, ''],
    ['CG125 闪光继电器 12V 10W', 'FL-CG125', ['CG125', 'GN125'], '12V 10W', [['12V 10W', 2.5]], '卤素灯'],
    ['摩托车闪光器适用 Honda WAVE110 38300-KWB-601', '38300-KWB-601', ['Honda WAVE110'], '38300-KWB-601', [['38300-KWB-601', 6]], '卤素灯 / LED 灯']
  ],
  高压包: [
    // 5 个都照 1688 商品属性（方案 A，用户 2026-12-02 定）；1688 没给价格，价格都是演示值；只有 ② 有规格
    ['摩托车高压包点火线圈 420664020 适用庞巴迪 Sea-Doo 游艇 / GTX', '420664020', ['庞巴迪 Sea-Doo 游艇', 'GTX'], '420664020', 35, ''],
    ['摩托车高压包 JH70 / CG125 / GY6125 单缸', 'JH70 / CG125 / GY6125', ['JH70', 'CG125', 'GY6 125'], 'JH70 / CG125 / GY6125', [['JH70高压包', 6.5], ['CG125高压包', 7], ['GY6125高压包', 7.5]], ''],
    ['摩托车点火线圈适用 LT50 33410-35340', '33410-35340', ['LT50'], '33410-35340', 12, ''],
    ['摩托车高压包适用 Kawasaki 21171-7047', '21171-7047', ['Kawasaki'], '21171-7047', 18, ''],
    ['摩托车点火线圈 GY6-125 / 豪迈125 12V 电容式 黑色', 'GY6-125', ['GY6-125', '豪迈125'], 'GY6-125', 8, '']
  ]
}