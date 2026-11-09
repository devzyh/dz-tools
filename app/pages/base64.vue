<script setup lang="ts">
import Base64Tool from '~/tools/converter/base64/tool.vue'

const tool = useToolPage('base64')
</script>

<template>
  <ToolPage :tool="tool">
    <Base64Tool />
  </ToolPage>
</template>
