<script setup lang="ts">
import { AppShell } from 'shared'
import { useI18n } from 'vue-i18n'
import HelloWorld from './components/HelloWorld.vue'

const { t } = useI18n()
const links = [
  { to: { name: 'stock.home' }, label: t('stock.app.nav.home') },
  { to: { name: 'stock.about' }, label: t('stock.app.nav.about') },
]
</script>

<template>
  <AppShell :links="links">
    <HelloWorld :msg="t('stock.app.title')" />
  </AppShell>
</template>
