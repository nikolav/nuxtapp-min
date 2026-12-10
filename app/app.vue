<script setup lang="ts">
const { finalizePendingLocaleChange } = useI18n();
</script>

<template>
  <AppSetupSeoBase />
  <NuxtLayout>
    <NuxtPage :transition="{ onBeforeEnter: finalizePendingLocaleChange }" />
  </NuxtLayout>
</template>
