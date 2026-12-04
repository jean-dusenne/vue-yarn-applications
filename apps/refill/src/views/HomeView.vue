<script setup lang="ts">
import { useSharedCounterStore } from 'shared'
import { useCounterStore } from '../stores/counter'
import { MButton, MStatusNotification } from '@mozaic-ds/vue'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { t } = useI18n()
const shared = useSharedCounterStore()
const counter = useCounterStore()
const today = dayjs().format('YYYY-MM-DD')
</script>

<template>
  <main>
    <h2>{{ t('refill.home.title') }}</h2>
    <MStatusNotification
      status="info"
      title="dayjs 1.11.13"
      :description="t('refill.home.today', { date: today })"
    />
    <MButton size="s" @click="shared.increment()">{{ t('refill.home.sharedCounter', { count: shared.count }) }}</MButton>
    <MButton size="s" @click="counter.increment()">{{ t('refill.home.counter', { count: counter.count }) }}</MButton>
    <MButton size="s" @click="router.push({ name: 'refill.about' })">{{ t('refill.home.goToAbout') }}</MButton>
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
