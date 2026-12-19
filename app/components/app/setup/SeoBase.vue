<script lang="ts" setup>
const { $$ } = useNuxtApp();
const route = useRoute();
const seoLocaleHead = useLocaleHead();
const { t } = useI18n();

const title = computed(() =>
  t(String($$.get(route.meta, "context.title", "#TBD"))),
);
const description = computed(() =>
  t(String($$.get(route.meta, "context.description", "#TBD"))),
);

useHead(() => ({
  htmlAttrs: {
    lang: seoLocaleHead.value.htmlAttrs.lang,
    dir: seoLocaleHead.value.htmlAttrs.dir,
  },
  link: [...(seoLocaleHead.value.link || [])],
  meta: [...(seoLocaleHead.value.meta || [])],
}));

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: $$.config("run.public.siteSeoImage"),
  ogImageWidth: $$.config("run.public.siteSeoImageW"),
  ogImageHeight: $$.config("run.public.siteSeoImageH"),
});

// @@eos
</script>

<template>
  <slot />
</template>
