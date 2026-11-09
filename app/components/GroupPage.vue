<script setup lang="ts">
import type { GroupMeta, ToolMeta } from '~/data/tools'

defineProps<{
  /** 分组元数据（来自 useGroupPage） */
  group: GroupMeta
  /** 组内可见工具 */
  tools: ToolMeta[]
}>()
</script>

<template>
  <div class="slug-page">
    <div class="group-header">
      <h2 class="group-title">{{ group.title }}</h2>
      <span v-if="group.description" class="group-desc">{{ group.description }}</span>
      <span class="group-count">{{ tools.length }}</span>
    </div>
    <div class="tool-grid">
      <ToolCard
        v-for="tool in tools"
        :key="tool.slug"
        :title="tool.title"
        :description="tool.description"
        :href="`/${tool.slug}`"
        :icon="tool.icon"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.slug-page:not(.tool-fullscreen) {
  padding-bottom: 0;
}

.group-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.group-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin: 0;
  padding-left: 10px;
  border-left: 3px solid #409eff;
  line-height: 1;
}

.group-desc {
  font-size: 13px;
  color: #909399;
}

.group-count {
  font-size: 12px;
  color: #909399;
  background: #f5f7fa;
  padding: 1px 8px;
  border-radius: 10px;
}

.tool-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}
</style>
