# DZ Tools

- 基于 Nuxt 4 的在线工具箱，支持多语言。
- 提供 Web 开发、文本处理、加解密、格式转换等常用工具。
- 支持部署在 Docker 或 Vercel 等服务商。

## 技术栈

- Nuxt 4 + TypeScript + SCSS
- Nuxt UI（Tailwind CSS v4）
- @nuxtjs/i18n（no_prefix 策略）
- @nuxtjs/sitemap
- Nitro Server Routes

## 项目结构

```
app/
├── components/          # 公共组件（含 ToolPage/GroupPage 布局壳）
├── composables/         # 组合式函数（含 useToolPage/useGroupPage 页面入口）
├── data/                # 站点数据（tools.ts 工具清单、links.ts 友链、books.ts 阅读）
├── assets/css/main.css  # Tailwind + Nuxt UI 主题入口
├── styles/index.scss    # 全局样式
├── layouts/
│   └── default.vue      # 默认布局
├── pages/               # 固定页面路由（每个工具/分组一个薄壳）
│   ├── index.vue        # 首页
│   ├── about.vue        # 关于
│   ├── links.vue        # 友情链接
│   ├── books.vue        # 阅读
│   ├── web.vue 等       # 分组页薄壳
│   └── json.vue 等      # 工具页薄壳（与工具清单 slug 一一对应）
├── tools/               # 工具实现（23 个工具，6 个分组，不含路由）
│   ├── converter/       # 转换器（base64、convert、timestamp、unicode）
│   ├── crypto/          # 加解密（crypto、hash）
│   ├── developer/       # 开发工具（cron、json、regex、xml、xslt）
│   ├── loghub/          # 通天晓（groovy-sql-json、oly-crypt，hidden 分组）
│   ├── text/            # 文本处理（count-text、diff、extract-text、join-text、markdown、password、sort-text）
│   └── web/             # Web 工具（bandwidth、html、myip）
├── app.vue              # 根组件
├── app.config.ts        # 应用配置
└── error.vue            # 错误页面（含 404）
server/
└── routes/ip.ts         # IP 查询接口
nuxt.config.ts           # Nuxt 配置
```

- **Hybrid 渲染**：页面 SSG 预渲染 + API Serverless
- **源码目录**：`app/`，`~` 别名解析到 `app/`
- **工具三件套**：新增一个工具 = `tools/{group}/{tool}/tool.vue` 实现 + `data/tools.ts` 清单登记一行 + `pages/{tool}.vue` 薄壳
- **工具清单**：`app/data/tools.ts` 是分组/工具元数据的唯一来源，首页、搜索、分组页、SEO 均消费它
- **布局壳**：`ToolPage.vue`（面包屑/标题/全屏/ClientOnly 边界）与 `GroupPage.vue`（分组卡片列表）承接公共布局，薄壳页面只做入口
- **统一短路径**：所有页面使用最短路径，无 `/tools/` 前缀

## 开发命令

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# SSG 静态预渲染
pnpm generate

# 预览构建结果
pnpm preview
```

## 部署方式

默认输出 Node.js 服务端，页面使用 SSG 预渲染，API 路由按部署平台运行。通过 `NITRO_PRESET` 环境变量可切换到其他平台（如 `vercel`、`netlify`、`docker`）。

- **生产（Docker）**：运行时基于 `oven/bun` 镜像以 Bun 启动 Nitro 产物，构建阶段仍使用 Node + pnpm
- **本地开发**：保持 Node，`pnpm dev` / `pnpm preview` 与生产运行同一份 `.output` 产物
