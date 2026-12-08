import { CATEGORY_PARAMS } from './qfCatalog.js'

/**
 * 两个完整演示商品（参考 1688 商品页的结构）
 * 字段说明（后台「新增 / 编辑产品」按这个结构录入）：
 *   基本信息：name 名称、code 货号、brand 品牌、model 型号、category 品类、spec 规格摘要、models 适用车型、material 材料
 *   skus：规格列表（只有一个维度，名称随意：型号、颜色、套装都可以），每个规格有图片（可选）、价格、库存
 *   params：品类参数（[名称, 值]，按品类不同）
 *   pack：包装信息（长宽高 cm、重量 kg、每箱数量）
 *   custom：定制（满 minQty 个可定制，按这个产品所有规格的总数算）
 *   leadDays：出货天数（现货 / 定制）
 *   ship：发货地与运费（人民币，每箱运费、起步价）
 *   video：主图视频
 */
const D = '/demo/'
// 规格：[id, 名称, 图片, 普通价, VIP 价, 库存]
const sku = (id, name, img, pn, pv, stock) => ({ id, name, img: img ? D + img : '', priceNormal: pn, priceVip: pv, stock, locked: 0 })

/** 演示商品 1：摩托车点火器（规格 = 型号，7 个，来自 1688 同类商品） */
export function igniter() {
  const skus = [
    // 前 5 个规格图换成用户提供的实拍图 ig_m1~ig_m5；实拍图只有 5 张，后 2 个规格暂用原图
    sku('gy6dc', 'GY6125 万能直流', 'ig_m1.jpg', 8.2, 7.4, 800),
    sku('cg125dc', 'CG125 万能直流', 'ig_m2.jpg', 6.8, 6.1, 1200),
    sku('gy6ac', 'GY6125 交流', 'ig_m3.jpg', 4.5, 4.1, 600),
    sku('cg125ac', 'CG125 交流', 'ig_m4.jpg', 4.2, 3.8, 0),
    sku('110w', '110 直流（带线）', 'ig_m5.jpg', 5.6, 5.0, 300),
    sku('110', '110 直流（不带线）', 'ig_s6.jpg', 4.8, 4.3, 450),
    sku('jh70', 'JH70', 'ig_s7.jpg', 3.34, 3.0, 2000)
  ]
  return {
    name: '摩托车点火器 CDI 直流 / 交流',
    brand: '奇峰 QIFENG',
    model: 'CDI-GY6 / CG125 系列',
    spec: '',
    models: ['GY6125', 'CG125', 'WAVE110', 'JH70'],
    material: '纯铜线圈 + ABS 阻燃外壳',
    boxQty: 50,
    skus,
    // 主图：用户提供的 5 张实拍图（已压缩为 jpg）；视频封面 ig_poster.jpg 也是用户提供的截图，视频本身后续再做
    images: [D + 'ig_m1.jpg', D + 'ig_m2.jpg', D + 'ig_m3.jpg', D + 'ig_m4.jpg', D + 'ig_m5.jpg'],
    imageNames: ['摩托车点火器（主图）', '摩托车点火器（正面）', '摩托车点火器（侧面）', '摩托车点火器（小款）', '摩托车点火器（带线）'],
    video: { src: D + 'ig_video.mp4', poster: D + 'ig_poster.jpg' },
    type: '摩托车点火器',
    // 商品参数：照 1688 商品属性，类型/品牌/型号/货号/规格用上面的基本信息，其余用品类参数（不含跨境信息）
    params: CATEGORY_PARAMS.点火器(),
    // 件重尺：每个规格一行 [长 cm, 宽 cm, 高 cm, 重量 g]，体积页面自动算；数值为演示值
    sizes: {
      gy6dc: [8.2, 5.6, 4.7, 120],
      cg125dc: [8.2, 5.6, 4.7, 120],
      gy6ac: [7.5, 5, 4, 95],
      cg125ac: [7.5, 5, 4, 95],
      '110w': [8, 5.5, 4.5, 110],
      110: [8, 5.5, 4.5, 100],
      jh70: [6, 4.5, 3.5, 80]
    },
    custom: { minQty: 500, bagColors: ['透明', '白色', '黑色'] },
    leadDays: { stock: 3, custom: 15 },

    ship: { from: '广东 广州', perPiece: 0.5, minFee: 60 }
  }
}

/** 演示商品 2：GY6 点火套件（同一商品下既有套装也有单个配件；套装库存单独计算） */
export function gy6Kit() {
  const skus = [
    sku('kit5', 'GY6 五件套（点火器+高压包+整流器+继电器+火花塞）', 'kit_5.jpg', 28, 25.2, 980),
    sku('kit3', 'GY6 点火三件套', 'kit_3.jpg', 21, 18.9, 998),
    sku('kit2', 'GY6 点火二件套', 'kit_2.jpg', 12, 10.8, 999),
    sku('rl', 'GY6 继电器（2 线公插防水）', 'kit_rl.jpg', 7, 6.3, 966),
    sku('re', '全波整流器-黑色', 'kit_re.jpg', 9, 8.1, 980),
    sku('ig', 'GY6 交流点火器', 'kit_ig.jpg', 9, 8.1, 966),
    sku('hc', 'GY6 高压包【黑色】', 'kit_hc.jpg', 9, 8.1, 988)
  ]
  return {
    name: 'GY6 50-150cc 点火系统套件（踏板 / ATV 沙滩车）',
    brand: '奇峰 QIFENG',
    model: 'GY6-KIT',
    spec: '套装 / 单配件',
    models: ['GY6 50', 'GY6 125', 'GY6 150', 'ATV 沙滩车'],
    material: '铜线圈 + 阻燃外壳',
    boxQty: 20,
    skus,
    // 12-08 用户补的五件套主图放第 1 张（列表封面）
    images: [D + 'QF-IG-002_1.jpg', D + 'kit_5.jpg', D + 'kit_3.jpg', D + 'kit_re.jpg', D + 'kit_hc.jpg'],
    type: '摩托车点火器',
    // 参数项与 qfCatalog.js 的点火器统一
    params: CATEGORY_PARAMS.点火器(),
    // 件重尺：[长 cm, 宽 cm, 高 cm, 重量 g]，数值为演示值
    sizes: {
      kit5: [22, 15, 8, 650],
      kit3: [18, 12, 6, 420],
      kit2: [15, 10, 5, 260],
      rl: [6, 4, 3, 45],
      re: [7, 5, 3, 90],
      ig: [7.5, 5, 4, 95],
      hc: [9, 6, 5, 160]
    },
    custom: { minQty: 100, bagColors: ['透明', '黑色'] },
    leadDays: { stock: 3, custom: 20 },
    ship: { from: '广东 广州', perPiece: 1, minFee: 60 }
  }
}
