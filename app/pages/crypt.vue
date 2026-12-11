<script setup lang="ts">
import CryptTool from '~/tools/cipher/crypt/tool.vue'

const tool = useToolPage('crypt')
</script>

<template>
  <ToolPage :tool="tool">
    <CryptTool />
  </ToolPage>
</template>
