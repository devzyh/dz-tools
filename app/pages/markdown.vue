<script setup lang="ts">
import MarkdownTool from '~/tools/text/markdown/tool.vue'

const tool = useToolPage('markdown')
</script>

<template>
  <ToolPage :tool="tool">
    <MarkdownTool />
  </ToolPage>
</template>
