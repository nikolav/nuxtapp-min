<script setup lang="ts">
import { useToggleFlag } from "~/composables/state/use-toggle-flag";

definePageMeta({
  context: {
    title: "pages.index.title",
    description: "pages.index.description",
  },

  layout: "default",
  i18n: {
    paths: {
      sr: "/dobrodosli",
      "sr-cyrl": "/dobrodosli",
      en: "/welcome",
    },
  },
});

const i18n = useI18n();

const toggle = useToggleFlag();

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--index">
    <AppNavLineSimple />
    <h2>
      <IconX class="t:text-sky-500 t:dark:text-red-500" icon="$complete" />
      <span class="t:text-v-success t:bg-v-on-success"> page:index </span>
    </h2>
    <AppBoxBase class="t:font-app-comic t:text-xl text-center">
      {{ $t("hello") }}
    </AppBoxBase>
    <div class="t:flex t:gap-x-2 t:justify-center">
      <VBtn @click="i18n.setLocale('sr')">sr</VBtn>
      <VBtn @click="i18n.setLocale('sr-cyrl')">sr-cyrl</VBtn>
      <VBtn @click="i18n.setLocale('en')">en</VBtn>
    </div>
    <AppBoxBase>
      <VBtn @click="toggle">ok</VBtn>
    </AppBoxBase>
    <AppOverlayScreen v-model="toggle.isActive.value">
      <VBtn @click="toggle.off">close</VBtn>
    </AppOverlayScreen>
  </AppBoxPageWrap>
</template>
