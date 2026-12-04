<script setup lang="ts">
import { MButton, MStatusNotification } from '@mozaic-ds/vue'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'

const router = useRouter()
const today = dayjs().format('YYYY-MM-DD')
</script>

<template>
  <main>
    <h2>Welcome to the stock app</h2>
    <MStatusNotification
      status="info"
      title="dayjs 1.10.8"
      :description="`Today: ${today}`"
    />
    <MButton size="s" @click="router.push({ name: 'stock.about' })">Go to About stock</MButton>
  </main>
</template>

<style scoped>
main {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}
</style>
