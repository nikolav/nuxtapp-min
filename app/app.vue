<script setup lang="ts">
const { finalizePendingLocaleChange } = useI18n();
</script>

<template>
  <AppBoxAppWrap class="app--root">
    <AppSetupBase />

    <AppSetupSeoBase />

    <AppSetupOnLocaleChange />

    <AppSetupOnPreferredDarkChange />

    <AppSetupEmit />

    <NuxtLayout>
      <NuxtPage :transition="{ onBeforeEnter: finalizePendingLocaleChange }" />
    </NuxtLayout>
  </AppBoxAppWrap>
</template>
