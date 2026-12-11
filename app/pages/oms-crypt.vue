<script setup lang="ts">
import OmsCryptTool from '~/tools/cipher/oms-crypt/tool.vue'

const tool = useToolPage('oms-crypt')
</script>

<template>
  <ToolPage :tool="tool">
    <OmsCryptTool />
  </ToolPage>
</template>
