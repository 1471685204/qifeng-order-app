import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { fileURLToPath } from 'url'
import vueDevTools from 'vite-plugin-vue-devtools'
import viteCompression from 'vite-plugin-compression'
import Components from 'unplugin-vue-components/vite'
import AutoImport from 'unplugin-auto-import/vite'
import ElementPlus from 'unplugin-element-plus/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { annotationPlugin } from './viteAnnotationPlugin'
import { qfMockServer } from '../shared/qfMockServer.js'
import fs from 'fs'
// import { visualizer } from 'rollup-plugin-visualizer'

// 启动时就预构建全部 Element Plus 组件样式。否则第一次打开用到新组件的页面时，
// Vite 会临时构建并强制整页刷新，表现为“点一次没反应、要点两次”。
const epDir = fileURLToPath(new URL('./node_modules/element-plus/es/components', import.meta.url))
const epStyles = fs.existsSync(epDir)
  ? fs.readdirSync(epDir).filter((n) => fs.existsSync(`${epDir}/${n}/style/css.mjs`)).map((n) => `element-plus/es/components/${n}/style/css`)
  : []

export default ({ mode }: { mode: string }) => {
  const root = process.cwd()
  const env = loadEnv(mode, root)
  const { VITE_VERSION, VITE_PORT, VITE_BASE_URL, VITE_API_PROXY_URL } = env

  return defineConfig({
    define: {
      __APP_VERSION__: JSON.stringify(VITE_VERSION)
    },
    base: process.env.BASE_PATH || '/',
    server: {
      port: Number(VITE_PORT),
      fs: {
        allow: [fileURLToPath(new URL('..', import.meta.url))]
      },
      proxy: {
        // 管理后台接口
        '/admin': {
          target: VITE_API_PROXY_URL,
          changeOrigin: true
        },
        // Web前台接口
        '/app': {
          target: VITE_API_PROXY_URL,
          changeOrigin: true
        },
        // 公共接口
        '/api': {
          target: VITE_API_PROXY_URL,
          changeOrigin: true
        },
        // 地图数据代理
        '/map-api': {
          target: 'https://geo.datav.aliyun.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/map-api/, '')
        }
      },
      host: true
    },
    // 路径别名
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@views': resolvePath('src/views'),
        '@imgs': resolvePath('src/assets/img'),
        '@icons': resolvePath('src/assets/icons'),
        '@utils': resolvePath('src/utils'),
        '@stores': resolvePath('src/store'),
        '@plugins': resolvePath('src/plugins'),
        '@styles': resolvePath('src/assets/styles')
      }
    },
    build: {
      target: 'es2015',
      outDir: 'dist',
      chunkSizeWarningLimit: 2000,
      minify: 'terser',
      terserOptions: {
        compress: {
          // 生产环境去除 console
          drop_console: true,
          // 生产环境去除 debugger
          drop_debugger: true
        }
      },
      dynamicImportVarsOptions: {
        warnOnError: true,
        exclude: [],
        include: ['src/views/**/*.vue']
      }
    },
    plugins: [
      // 原型标注保存中间件：拦截 POST /__annotation_save__ 写入 public/annotations
      annotationPlugin(),
      qfMockServer(),
      vue(),
      // 自动按需导入 API
      AutoImport({
        imports: ['vue', 'vue-router', 'pinia', '@vueuse/core'],
        dts: 'src/types/auto-imports.d.ts',
        resolvers: [ElementPlusResolver()],
        eslintrc: {
          enabled: true,
          filepath: './.auto-import.json',
          globalsPropValue: true
        }
      }),
      // 自动按需导入组件
      Components({
        dts: 'src/types/components.d.ts',
        resolvers: [ElementPlusResolver()]
      }),
      // 按需定制主题配置
      ElementPlus({
        useSource: true
      }),
      // 压缩
      viteCompression({
        verbose: false, // 是否在控制台输出压缩结果
        disable: false, // 是否禁用
        algorithm: 'gzip', // 压缩算法
        ext: '.gz', // 压缩后的文件名后缀
        threshold: 10240, // 只有大小大于该值的资源会被处理 10240B = 10KB
        deleteOriginFile: false // 压缩后是否删除原文件
      }),
      // vue-devtools 浮窗会在页面底部显示 V 标 + 定位图标，干扰页面浏览
      // 如需调试用浏览器 Vue.js Devtools 扩展即可，此处关闭页面浮窗
      // vueDevTools()
      // 打包分析
      // visualizer({
      //   open: true,
      //   gzipSize: true,
      //   brotliSize: true,
      //   filename: 'dist/stats.html' // 分析图生成的文件名及路径
      // }),
    ],
    // 依赖预构建：避免运行时重复请求与转换，提升首次加载速度
    optimizeDeps: {
      include: [
        'echarts/core',
        'echarts/charts',
        'echarts/components',
        'echarts/renderers',
        'xlsx',
        'xgplayer',
        'crypto-js',
        'file-saver',
        'vue-img-cutter',
        'element-plus/es',
        ...epStyles,
        'element-plus/es/components/message-box/style/index',
        'element-plus/es/components/notification/style/index',
        'element-plus/es/components/message/style/index',
        'element-plus/es/components/upload/style/index',
        'element-plus/es/components/button/style/index',
        'element-plus/es/components/icon/style/index'
      ]
    },
    css: {
      preprocessorOptions: {
        // sass variable and mixin
        scss: {
          additionalData: `
            @use "@styles/el-light.scss" as *; 
            @use "@styles/variables.scss" as *; 
            @use "@styles/mixin.scss" as *;
          `
        }
      },
      postcss: {
        plugins: [
          {
            postcssPlugin: 'internal:charset-removal',
            AtRule: {
              charset: (atRule) => {
                if (atRule.name === 'charset') {
                  atRule.remove()
                }
              }
            }
          }
        ]
      }
    }
  })
}

function resolvePath(paths: string) {
  return path.resolve(__dirname, paths)
}
