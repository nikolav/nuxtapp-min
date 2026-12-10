<script setup lang="ts">
import { FOO } from "#shared/utils";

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
    <p>{{ $t("hello") }}</p>
    <div class="c1">
      <button @click="i18n.setLocale('sr')">sr</button>
      <button @click="i18n.setLocale('sr-cyrl')">sr-cyrl</button>
      <button @click="i18n.setLocale('en')">en</button>
    </div>
    <div>
      <small>
        <pre>FOO: [{{ FOO }}]</pre>
      </small>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.c1 {
  display: flex;
  gap: 1rem;
}
</style>
