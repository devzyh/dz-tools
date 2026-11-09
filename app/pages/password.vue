<script setup lang="ts">
import PasswordTool from '~/tools/text/password/tool.vue'

const tool = useToolPage('password')
</script>

<template>
  <ToolPage :tool="tool">
    <PasswordTool />
  </ToolPage>
</template>
