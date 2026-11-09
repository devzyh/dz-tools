<script setup lang="ts">
import OlyCryptTool from '~/tools/loghub/oly-crypt/tool.vue'

const tool = useToolPage('oly-crypt')
</script>

<template>
  <ToolPage :tool="tool">
    <OlyCryptTool />
  </ToolPage>
</template>
