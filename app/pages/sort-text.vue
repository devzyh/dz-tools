<script setup lang="ts">
import SortTextTool from '~/tools/text/sort-text/tool.vue'

const tool = useToolPage('sort-text')
</script>

<template>
  <ToolPage :tool="tool">
    <SortTextTool />
  </ToolPage>
</template>
