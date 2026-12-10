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
    <h2 class="dark:t-bg-black dark:t-text-white">page:index</h2>
    <p>
      <IconX icon="x:iron-man-mask" size="1em" />
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias numquam
      cum neque.
    </p>
    <AppBoxBase>
      {{ $t("hello") }}
    </AppBoxBase>
    <div class="c1">
      <button @click="i18n.setLocale('sr')">sr</button>
      <button @click="i18n.setLocale('sr-cyrl')">sr-cyrl</button>
      <button @click="i18n.setLocale('en')">en</button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.c1 {
  display: flex;
  gap: 1rem;
}
</style>
