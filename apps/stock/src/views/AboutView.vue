<script setup lang="ts">
import { BaseButton, useToggle } from 'shared'

const { value: open, toggle } = useToggle()
</script>

<template>
  <div class="about">
    <h1>This is an about page</h1>
    <BaseButton :label="open ? 'Hide' : 'Show'" @click="toggle" />
    <p v-if="open">Rendered with shared components and composables.</p>
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
