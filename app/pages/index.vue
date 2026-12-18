<script setup lang="ts">
import { useMessagingDeviceToken$ } from "~/composables/device/use-messaging-device-token-obs";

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

const fcm = useMessagingDeviceToken$();
const tokens = useObservable(fcm.tokens$);

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--index">
    <AppNavLineSimple />
    <div class="t:text-2xl t:text-center t:p-5">
      <pre>🚧</pre>
      <pre>tokens: [{{ tokens }}]</pre>
    </div>
  </AppBoxPageWrap>
</template>
