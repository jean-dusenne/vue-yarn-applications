<script setup lang="ts">
import { BaseButton, useToggle } from 'shared'
import TheWelcome from '../components/TheWelcome.vue'

const { value: open, toggle } = useToggle()
</script>

<template>
  <main>
    <BaseButton :label="open ? 'Hide welcome' : 'Show welcome'" @click="toggle" />
    <TheWelcome v-if="open" />
  </main>
</template>
