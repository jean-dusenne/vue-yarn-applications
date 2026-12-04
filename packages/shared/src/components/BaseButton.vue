<script setup lang="ts">
import { MButton } from '@mozaic-ds/vue'

defineProps<{
  label: string
}>()
</script>

<template>
  <MButton size="s" type="button">{{ label }}</MButton>
</template>
