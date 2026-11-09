<script setup lang="ts">
import XmlTool from '~/tools/developer/xml/tool.vue'

const tool = useToolPage('xml')
</script>

<template>
  <ToolPage :tool="tool">
    <XmlTool />
  </ToolPage>
</template>
