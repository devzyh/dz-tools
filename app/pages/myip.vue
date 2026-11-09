<script setup lang="ts">
import MyipTool from '~/tools/web/myip/tool.vue'

const tool = useToolPage('myip')
</script>

<template>
  <ToolPage :tool="tool">
    <MyipTool />
  </ToolPage>
</template>
