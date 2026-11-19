<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <button type="button" class="base-button">{{ label }}</button>
</template>

<style scoped>
.base-button {
  padding: 0.5rem 1rem;
  border: 1px solid currentColor;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
</style>
