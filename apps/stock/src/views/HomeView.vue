<script setup lang="ts">
import { useSharedCounterStore } from 'shared'
import { MButton, MStatusNotification } from '@mozaic-ds/vue'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { t } = useI18n()
const shared = useSharedCounterStore()
const today = dayjs().format('YYYY-MM-DD')
</script>

<template>
  <main>
    <h2>{{ t('stock.home.title') }}</h2>
    <MStatusNotification
      status="info"
      title="dayjs 1.10.8"
      :description="t('stock.home.today', { date: today })"
    />
    <MButton size="s" @click="shared.increment()">{{ t('stock.home.sharedCounter', { count: shared.count }) }}</MButton>
    <MButton size="s" @click="router.push({ name: 'stock.about' })">{{ t('stock.home.goToAbout') }}</MButton>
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
