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
  <AppBoxPageWrap class="page--index">
    <AppNavLineSimple />
    <h2>page:index</h2>
    <p>
      <IconX
        class="t:text-sky-500 t:dark:text-red-500"
        icon="x:iron-man-mask"
        size="2em"
      />
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias numquam
      cum neque.
    </p>
    <AppBoxBase>
      {{ $t("hello") }}
    </AppBoxBase>
    <div class="t:flex t:gap-4 t:justify-center">
      <button @click="i18n.setLocale('sr')">sr</button>
      <button @click="i18n.setLocale('sr-cyrl')">sr-cyrl</button>
      <button @click="i18n.setLocale('en')">en</button>
    </div>
  </AppBoxPageWrap>
</template>
