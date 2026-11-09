---
name: create-tool
description: 为 DZ Tools 项目创建新的在线工具——生成 tool.vue 实现、页面薄壳并在清单中注册。当用户要新增、添加、创建一个工具,或搭建工具脚手架(scaffold a tool)时使用。
---

# create-tool

为 DZ Tools 创建一个新的在线工具。新工具 = **三步**:实现组件 + 清单登记 + 固定页面薄壳。

## 何时使用

用户表达「新增 / 添加 / 创建一个工具」「加个 XX 工具」「脚手架一个新工具」等意图时。
本 skill 优先根据需求**直接推断全部字段并生成**,只在缺关键字段时才追问。

## 目录约定(必须遵守)

- `app/tools/{group}/{tool}/tool.vue` — 工具实现组件(两层 kebab-case 目录)
- `app/data/tools.ts` — **唯一清单**:分组、工具元数据与查询函数都在此,新工具必须登记
- `app/pages/{tool}.vue` — 固定页薄壳,URL 即 `/{tool}`(无 `/tools/` 前缀)
- 路由**不是**自动推导的:页面文件即路由,没有 glob、没有 registry、没有 catch-all

## 字段推断规则(智能生成)

收到需求后,先按以下规则推断字段,能定的直接定:

| 字段 | 推断方式 |
|---|---|
| `slug`(目录名/页面名/清单 slug) | 由工具功能推 kebab-case 英文名,如「JSON 格式化」→ `json-format`。三处必须一致。 |
| `group`(分组) | **优先归入现有分组**:`converter` / `crypto` / `developer` / `loghub` / `text` / `web`。仅当确实不属于任何现有分组时,才新建分组。 |
| `title` | 中文,简洁名词(如「JSON 编辑器」)。 |
| `description` | 中文一句话说明功能。 |
| `icon` | 选贴合功能的 Element Plus 图标名(PascalCase,经 Iconify `ep` 集合渲染),如 `Document` / `Edit` / `CopyDocument` / `Calendar` / `Key` / `Lock`。可用图标见 https://icon-sets.iconify.design/ep/ |
| `showHeader` | 多数工具不写(显示标题与描述);编辑器类全屏工具写 `false`。 |
| `sort` | **读取 `app/data/tools.ts` 中同组所有工具的 `sort`,取最大值 + 1**。 |

### 仅在缺关键字段时追问

- `slug`、`group`、`title` 三者任一无法合理推断 → 向用户追问。
- `description`、`icon`、`showHeader` 可合理推断,**不必追问**。
- 若需新建分组,确认分组显示标题(可默认等于目录名)。

## 三步模板

### 1. 工具实现 `app/tools/{group}/{tool}/tool.vue`

```vue
<script setup lang="ts">
// 工具逻辑
</script>

<template>
  <div class="tool-form">
    <!-- Input area -->
    <div class="tool-actions">
      <UButton>执行</UButton>
    </div>
    <!-- Output area -->
  </div>
</template>

<style scoped lang="scss">
.tool-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tool-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
```

组件内**禁止**调用 `usePageSeo`——SEO 由页面薄壳统一注入,重复调用会冲突。

### 2. 清单登记 `app/data/tools.ts`

在 `tools` 数组中、对应分组注释下添加一行(字段与 `ToolMeta` 接口一致):

```ts
{ slug: 'json-format', group: 'developer', title: 'JSON 格式化', description: '...', sort: 6, icon: 'Edit' },
```

新建分组时,还需在 `groups` 数组添加一行:

```ts
{ slug: 'ai', title: 'AI', description: null, sort: 7 },
```

`hidden: true` 的工具不进首页/搜索/分组列表,但页面仍可直达(隐藏分组同理)。

### 3. 页面薄壳 `app/pages/{tool}.vue`

```vue
<script setup lang="ts">
import JsonFormatTool from '~/tools/developer/json-format/tool.vue'

const tool = useToolPage('json-format')
</script>

<template>
  <ToolPage :tool="tool">
    <JsonFormatTool />
  </ToolPage>
</template>
```

组件导入名 = slug 的 PascalCase + `Tool`(如 `extract-text` → `ExtractTextTool`)。
`<ClientOnly>` 由 `ToolPage` 内部处理,薄壳里不要重复包。

## 核心约定(易踩坑)

1. **sort 必须读清单同组取 max+1**,不要随手写 1,否则排序错乱。
2. **三处命名一致**:目录名、清单 `slug`、页面文件名必须完全相同,否则清单查不到(页面会 404)。
3. **icon 用 Element Plus 图标名**(PascalCase 字符串,由 ToolCard 经 Iconify `ep` 集合渲染为 `i-ep-*`),不是路径、不是 SVG。
4. **两层 kebab-case 目录**:`{group}/{tool}/`,组件文件名固定 `tool.vue`。
5. **UI 组件用 Nuxt UI**(UButton/UInput/UTextarea/USelect 等,尺寸用默认 md),操作提示走 `useMessage()` / `copyToClipboard()`——句式与类型规则见项目 `AGENTS.md` 的「UI 规范」一节。
6. **页面薄壳保持极简**:布局、SEO、全屏、404 全部由 `ToolPage` / `useToolPage` 承担,薄壳里只写导入与两行模板。

## 其他

- **已存在检查**:若 `app/tools/{group}/{tool}/` 或 `app/pages/{tool}.vue` 已存在,停止并告知用户,不要覆盖。
- 浏览器 only 库(如 `jsoneditor`)需在 `tool.vue` 内用动态 `import()` + `import.meta.client` 守卫加载——详见项目 `AGENTS.md`,本 skill 不重复。
- 工具实现超过 500 行时,把独立的数据/算法拆为同目录 `.ts` 模块(参考 `regex/reference.ts`、`markdown/file-io.ts`)。
- 完成后告知用户:已创建 `tools/{group}/{tool}/`,访问路径 `/{tool}`。
