<script setup lang="ts">
import GroovySqlJsonTool from '~/tools/loghub/groovy-sql-json/tool.vue'

const tool = useToolPage('groovy-sql-json')
</script>

<template>
  <ToolPage :tool="tool">
    <GroovySqlJsonTool />
  </ToolPage>
</template>
