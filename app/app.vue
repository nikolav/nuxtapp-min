<script setup lang="ts">
const { finalizePendingLocaleChange } = useI18n();
</script>

<template>
  <AppSetupBase />

  <AppSetupSeoBase />

  <AppSetupOnLocaleChange />

  <AppSetupOnPreferredDarkChange />

  <AppSetupEmit />

  <NuxtLayout>
    <NuxtPage :transition="{ onBeforeEnter: finalizePendingLocaleChange }" />
  </NuxtLayout>
</template>
