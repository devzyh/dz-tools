<script setup lang="ts">
import RegexTool from '~/tools/developer/regex/tool.vue'

const tool = useToolPage('regex')
</script>

<template>
  <ToolPage :tool="tool">
    <RegexTool />
  </ToolPage>
</template>
