<script setup lang="ts">
import { MButton } from '@mozaic-ds/vue'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <main>
    <h2>Welcome to the stock app</h2>
    <MButton size="s" @click="router.push({ name: 'stock.about' })">Go to About stock</MButton>
  </main>
</template>
