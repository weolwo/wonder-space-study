# Wonder Space Study（《归界》Vue 3 + Vite 现代化学习重构工程）

本项目将《归界 · 血月双星 · 弦月流光》原始单文件/分片式网页打包产物（`GJ.define` + Base64 `.01.js` 分片 + 内联 Three.js）重构为标准的 **Vue 3 + Vite + Three.js (`r180`) + ES Modules** 前端工程结构，仅用于学习与技术研究。

## 技术栈

- **框架与构建**：Vue 3（Composition API / SFC）、Vite 8
- **3D 渲染引擎**：Three.js `0.180.0`（npm 依赖，不再内置 vendor 副本）
- **代码规范**：Prettier（已对 `src/` 下全部模块做可读化格式化）
- **静态资源**：还原为真实二进制文件，统一存放在 `public/assets/`（无 Base64 `.01.js` 分片）

## 目录结构

```text
wonder-space-study/
├── index.html                        # Vite 入口页（无 B 站外壳、埋点与强制跳转）
├── vite.config.js                    # Vite 配置（base: './'、@ 别名）
├── package.json                      # 项目依赖与脚本
├── public/
│   └── assets/                       # 还原后的真实二进制资源（12 项）
│       ├── art/                      # drawing.jpg、ran.jpg、yi.jpg
│       ├── audio/                    # window.mp3、voyage.mp3、battle.mp3
│       ├── model/                    # port.gz（海港城量化网格）
│       └── textures/                 # gold.png、rock.png、sky.png、storm.png、trees.png
└── src/
    ├── main.js                       # Vue 3 应用挂载与全局样式引入
    ├── App.vue                       # 画布宿主、引擎生命周期与 #look 路由同步
    ├── config/
    │   └── assets.js                 # 统一资源清单（基于 import.meta.env.BASE_URL）
    ├── composables/
    │   └── useGraphicsSettings.js    # 图形降级、软渲染检测、FPS 采样与故障兜底
    ├── components/
    │   ├── LoadingOverlay.vue        # 加载动画与失败重试界面
    │   └── GraphicsDialog.vue        # 卡顿处理 / 流畅模式弹窗（Teleport 至 HUD/body）
    ├── styles/                       # 7 个原始样式表及汇总入口 index.css
    └── engine/                       # 88 个标准 ES Module + portrait.js（共 89 个引擎模块）
        ├── index.js                  # 统一导出 bootEngine / showGJPortrait / syncPortraitHashMode
        ├── portrait.js               # 3D 角色展示台（#look）
        ├── camera/                   # 镜头桩模块（原线上版即为 ()=>null）
        ├── characters/               # 程序化建模、表情、服饰、飞牌武器、IK（19 文件）
        ├── combat/                   # 战斗状态机、连招缓冲、扑克图集、大招舞台（15 文件）
        ├── play/                     # main.js 启动入口、飞行、滑翔、游船、游泳（9 文件）
        ├── sound/                    # Web Audio API 实时音效合成（3 文件）
        ├── ui/                       # 游戏 HUD、双人分屏、小雷达、原画彩蛋（9 文件）
        └── world/                    # 地形、街区、着色器、后处理、寻路、短片镜头（31 文件）
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 生产构建（输出到 dist/）
npm run build

# 预览生产构建产物
npm run preview

# 格式化 / 校验代码格式
npm run format
npm run format:check
```

## 访问入口

- **游戏主页**：`http://localhost:5173/`（生产预览默认 `4173`）
- **3D 角色展示台**：`http://localhost:5173/#look`
- **离线拍片渲染钩子**：`http://localhost:5173/?render&w=1600`

## 重构说明

1. 彻底移除原有 `GJ.define` / `GJ.part` / `GJ.start` 离线模块加载器与 `runtime.js` / `start.js` / `performance.js` 全局脚本，全部改写为标准 ES Module 与 Vue 3 响应式状态。
2. 9 组 Base64 `.js` 分片全部解码还原为标准 PNG/JPG/MP3/GZ 静态文件，并补充 3 个运行期动态加载文件（`ran.jpg`、`yi.jpg`、`battle.mp3`）。
3. `src/engine/play/main.js` 中对 `port.gz` 增加魔数校验（`0x1f 0x8b`），避免部分 HTTP 服务器自动解压 `Content-Encoding: gzip` 时触发二次解压错误。
4. 保留原项目 `body > canvas` 与 `body:not(.loading) > :not(canvas):not(#gg):not(#load)` 的选择器语义，通过 Vue `<Teleport>` 挂载 `<canvas>`、加载层、弹窗及 HUD 内的「卡顿处理」按钮。
5. 已移除所有第三方托管壳脚本、性能埋点（`__TOY_PERF__`）及顶层跳转拦截（`location.replace`）。

## 致谢与声明

原作品创意及原始网页产物版权归原作者（黑马程序员《归界》）所有。本仓库仅作为现代前端架构迁移（Vue 3 + Vite + ESM + Three.js）与渲染/音频/IK 技术学习研究项目。
