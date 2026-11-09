<script setup lang="ts">
import CountTextTool from '~/tools/text/count-text/tool.vue'

const tool = useToolPage('count-text')
</script>

<template>
  <ToolPage :tool="tool">
    <CountTextTool />
  </ToolPage>
</template>
