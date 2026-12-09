<script setup lang="ts">
import { AppShell } from 'shared'
import { useI18n } from 'vue-i18n'
import HelloWorld from './components/HelloWorld.vue'

const { t } = useI18n()
const links = [
  { to: { name: 'refill.home' }, label: t('refill.app.nav.home') },
  { to: { name: 'refill.about' }, label: t('refill.app.nav.about') },
]
</script>

<template>
  <AppShell :links="links">
    <HelloWorld :msg="t('refill.app.title')" />
  </AppShell>
</template>
