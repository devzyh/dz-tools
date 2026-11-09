<script setup lang="ts">
import ExtractTextTool from '~/tools/text/extract-text/tool.vue'

const tool = useToolPage('extract-text')
</script>

<template>
  <ToolPage :tool="tool">
    <ExtractTextTool />
  </ToolPage>
</template>
