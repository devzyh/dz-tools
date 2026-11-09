<script setup lang="ts">
import HtmlTool from '~/tools/web/html/tool.vue'

const tool = useToolPage('html')
</script>

<template>
  <ToolPage :tool="tool">
    <HtmlTool />
  </ToolPage>
</template>
