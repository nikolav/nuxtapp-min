<script setup lang="ts">
import { useDocs } from "~/composables/docs/use-docs";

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

const { $$ } = useNuxtApp();
const i18n = useI18n();

const dd = useDocs("foo:1", {
  get: (item) => <TNullish<string>>item["id"],
  set: (item, key) => (item["id"] = `${key ?? $$.uuid()}`),
});

const VAR = $$.config("run.public.siteSeoImage");

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--index">
    <AppNavLineSimple />
    <h2>page:index</h2>
    <small>
      <pre>VAR: [{{ VAR }}]</pre>
    </small>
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
    <AppBoxBase class="t:flex t:gap-x-2 t:px-2 t:*:bg-sky-500 t:*:p-2">
      <button
        @click="
          dd.commit({
            id: '04adae5f-84ab-4495-9f72-8db87bc8b41a',
            x: Math.random(),
          })
        "
      >
        ok
      </button>
      <button @click="dd.pull()">pull</button>
    </AppBoxBase>
    <small>
      <pre>{{ dd.data.value }}</pre>
    </small>
  </AppBoxPageWrap>
</template>
