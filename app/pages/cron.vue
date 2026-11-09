<script setup lang="ts">
import CronTool from '~/tools/developer/cron/tool.vue'

const tool = useToolPage('cron')
</script>

<template>
  <ToolPage :tool="tool">
    <CronTool />
  </ToolPage>
</template>
