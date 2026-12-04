<script setup lang="ts">
import { MButton } from '@mozaic-ds/vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { t } = useI18n()
</script>

<template>
  <div class="about">
    <h1>{{ t('refill.about.title') }}</h1>
    <MButton size="s" @click="router.push({ name: 'refill.home' })">{{ t('refill.about.back') }}</MButton>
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
