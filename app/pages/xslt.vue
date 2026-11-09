<script setup lang="ts">
import XsltTool from '~/tools/developer/xslt/tool.vue'

const tool = useToolPage('xslt')
</script>

<template>
  <ToolPage :tool="tool">
    <XsltTool />
  </ToolPage>
</template>
