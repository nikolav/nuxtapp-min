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

const i18n = useI18n();

const dd = useDocs("foo:1", {
  get: (item) => <TNullish<string>>item["id"],
  set: (item, k) => {
    item["id"] = `${k ?? Math.random()}`;
  },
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
    <AppBoxBase>
      {{ $t("hello") }}
    </AppBoxBase>
    <div class="t:flex t:gap-x-2 t:justify-center">
      <VBtn @click="i18n.setLocale('sr')">sr</VBtn>
      <VBtn @click="i18n.setLocale('sr-cyrl')">sr-cyrl</VBtn>
      <VBtn @click="i18n.setLocale('en')">en</VBtn>
    </div>
    <AppBoxBase>
      <VBtn @click="dd.commit({ id: '122333', x: Math.random() })">ok</VBtn>
    </AppBoxBase>
    <small>
      <pre>{{ dd.data.value }}</pre>
    </small>
  </AppBoxPageWrap>
</template>
