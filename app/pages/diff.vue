<script setup lang="ts">
import DiffTool from '~/tools/text/diff/tool.vue'

const tool = useToolPage('diff')
</script>

<template>
  <ToolPage :tool="tool">
    <DiffTool />
  </ToolPage>
</template>
