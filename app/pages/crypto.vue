<script setup lang="ts">
import CryptoTool from '~/tools/crypto/crypto/tool.vue'

const tool = useToolPage('crypto')
</script>

<template>
  <ToolPage :tool="tool">
    <CryptoTool />
  </ToolPage>
</template>
