<script setup lang="ts">
import { MButton } from '@mozaic-ds/vue'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="about">
    <h1>About the refill app</h1>
    <MButton size="s" @click="router.push({ name: 'refill.home' })">Back</MButton>
  </div>
</template>

<style>
.about {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}

@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    justify-content: center;
  }
}
</style>
