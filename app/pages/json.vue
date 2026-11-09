<script setup lang="ts">
import JsonTool from '~/tools/developer/json/tool.vue'

const tool = useToolPage('json')
</script>

<template>
  <ToolPage :tool="tool">
    <JsonTool />
  </ToolPage>
</template>
