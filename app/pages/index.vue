<script setup lang="ts">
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

// @@eos
</script>

<template>
  <div class="page--index">
    <AppNavLineSimple />
    <h2>page:index</h2>
    <p class="t:text-red-500">
      <IconX class="t:text-sky-500 t:dark:text-red-500" icon="$complete" />
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias numquam
      cum neque.
    </p>
    <AppBoxBase class="t:font-app-comic t:text-xl text-center">
      {{ $t("hello") }}
    </AppBoxBase>
    <div class="t:flex t:gap-x-2 t:justify-center">
      <VBtn @click="i18n.setLocale('sr')">sr</VBtn>
      <VBtn @click="i18n.setLocale('sr-cyrl')">sr-cyrl</VBtn>
      <VBtn @click="i18n.setLocale('en')">en</VBtn>
    </div>
  </div>
</template>
