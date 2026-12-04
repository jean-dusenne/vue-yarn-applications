<script setup lang="ts">
import { BaseButton, useToggle } from 'shared'
import { useI18n } from 'vue-i18n'
import TheWelcome from '../components/TheWelcome.vue'

const { t } = useI18n()
const { value: open, toggle } = useToggle()
</script>

<template>
  <main>
    <BaseButton :label="open ? t('portal.home.hide') : t('portal.home.show')" @click="toggle" />
    <TheWelcome v-if="open" />
  </main>
</template>
