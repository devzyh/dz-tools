<script setup lang="ts">
import UnicodeTool from '~/tools/converter/unicode/tool.vue'

const tool = useToolPage('unicode')
</script>

<template>
  <ToolPage :tool="tool">
    <UnicodeTool />
  </ToolPage>
</template>
