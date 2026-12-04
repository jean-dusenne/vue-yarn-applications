<script setup lang="ts">
import { MButton } from '@mozaic-ds/vue'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <main>
    <h2>Welcome to the refill app</h2>
    <MButton size="s" @click="router.push({ name: 'refill.about' })">Go to About refill</MButton>
  </main>
</template>
