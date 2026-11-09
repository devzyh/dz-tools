<script setup lang="ts">
import TimestampTool from '~/tools/converter/timestamp/tool.vue'

const tool = useToolPage('timestamp')
</script>

<template>
  <ToolPage :tool="tool">
    <TimestampTool />
  </ToolPage>
</template>
