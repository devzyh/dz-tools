<script setup lang="ts">
import JoinTextTool from '~/tools/text/join-text/tool.vue'

const tool = useToolPage('join-text')
</script>

<template>
  <ToolPage :tool="tool">
    <JoinTextTool />
  </ToolPage>
</template>
