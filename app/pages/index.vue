<script setup lang="ts">
import { useAsyncGraphqlData } from "~/composables/request/use-async-graphql-data";
import { Q_test } from "~/graphql";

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

const d = useAsyncGraphqlData({
  key: "d9bdeac9-e769-5f77-9702-75e129ff0d34",
  document: Q_test,
  variables: { data: "foo1" },
  immediate: true,
});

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
    <AppBoxBase class="t:font-app-comic t:text-center">
      {{ $t("hello") }}
    </AppBoxBase>
    <div class="t:flex t:gap-4 t:justify-center">
      <button @click="i18n.setLocale('sr')">sr</button>
      <button @click="i18n.setLocale('sr-cyrl')">sr-cyrl</button>
      <button @click="i18n.setLocale('en')">en</button>
    </div>
    <button @click="d.refresh()" class="t:p-2 t:bg-indigo-500">refresh</button>
    <small>
      <pre>{{ d.data.value }}</pre>
    </small>
  </AppBoxPageWrap>
</template>
