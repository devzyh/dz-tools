<script setup lang="ts">
import ConvertTool from '~/tools/converter/convert/tool.vue'

const tool = useToolPage('convert')
</script>

<template>
  <ToolPage :tool="tool">
    <ConvertTool />
  </ToolPage>
</template>
