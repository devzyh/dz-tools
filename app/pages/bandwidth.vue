<script setup lang="ts">
import BandwidthTool from '~/tools/web/bandwidth/tool.vue'

const tool = useToolPage('bandwidth')
</script>

<template>
  <ToolPage :tool="tool">
    <BandwidthTool />
  </ToolPage>
</template>
