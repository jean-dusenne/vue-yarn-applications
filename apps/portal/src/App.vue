<script setup lang="ts">
import { AppShell } from 'shared'
import { useI18n } from 'vue-i18n'
import HelloWorld from './components/HelloWorld.vue'

const { t } = useI18n()
const links = [
  { to: { name: 'home' }, label: t('portal.app.nav.home') },
  { to: { name: 'stock.home' }, label: t('portal.app.nav.stock') },
  { to: { name: 'refill.home' }, label: t('portal.app.nav.refill') },
]
</script>

<template>
  <AppShell :links="links">
    <HelloWorld :msg="t('portal.app.title')" />
  </AppShell>
</template>
