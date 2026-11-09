<script setup lang="ts">
import type { ToolMeta } from '~/data/tools'
import { getGroup } from '~/data/tools'

const props = defineProps<{
  /** 工具元数据（来自 useToolPage） */
  tool: ToolMeta
}>()

const group = computed(() => getGroup(props.tool.group))
const { cacheEnabled } = useAppSettings()
const { fullscreen } = useToolFullscreen()
</script>

<template>
  <div class="slug-page" :class="{ 'tool-fullscreen': fullscreen }">
    <div class="tool-topbar">
      <nav class="tool-breadcrumb">
        <NuxtLink to="/">首页</NuxtLink>
        <template v-if="group">
          <span class="separator">/</span>
          <NuxtLink :to="`/${group.slug}`">{{ group.title }}</NuxtLink>
          <span class="separator">/</span>
        </template>
        <span class="current">{{ tool.title }}</span>
      </nav>
      <ClientOnly>
        <FullscreenButton v-model:fullscreen="fullscreen" />
      </ClientOnly>
    </div>

    <template v-if="tool.showHeader !== false">
      <h1 class="tool-title">{{ tool.title }}</h1>
      <p class="tool-desc">{{ tool.description }}</p>
    </template>

    <ClientOnly>
      <div v-if="!cacheEnabled" class="cache-tip">{{ $t('settings.cacheDisabledTip') }}</div>
    </ClientOnly>

    <!-- 工具体为客户端岛：预渲染产出壳 + meta，工具代码只在浏览器执行 -->
    <div class="tool-content">
      <ClientOnly>
        <slot />
      </ClientOnly>
    </div>
  </div>
</template>

<style scoped lang="scss">
// 全屏态由全局 .slug-page.tool-fullscreen 控制内边距,此处仅在普通态清零
.slug-page:not(.tool-fullscreen) {
  padding-bottom: 0;
}

.tool-topbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.tool-topbar .tool-breadcrumb {
  flex: 1;
  min-width: 0;
  // 移动端面包屑过长时截断,保证右侧按钮始终可见
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.tool-breadcrumb {
  font-size: 13px;
  color: #909399;

  a {
    color: #909399;
    text-decoration: none;

    &:hover {
      color: #409eff;
    }
  }

  .separator {
    margin: 0 6px;
  }

  .current {
    color: #606266;
  }
}

.cache-tip {
  font-size: 13px;
  color: var(--ui-warning);
  background: color-mix(in srgb, var(--ui-warning) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--ui-warning) 25%, transparent);
  border-radius: 4px;
  padding: 8px 12px;
  margin-bottom: 16px;
}

.tool-title {
  font-size: 22px;
  color: #303133;
  margin-bottom: 8px;
}

.tool-desc {
  color: #909399;
  font-size: 14px;
  margin-bottom: 24px;
}
</style>
