<script setup lang="ts">
import HashTool from '~/tools/cipher/hash/tool.vue'

const tool = useToolPage('hash')
</script>

<template>
  <ToolPage :tool="tool">
    <HashTool />
  </ToolPage>
</template>
