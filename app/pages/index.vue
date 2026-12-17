<script setup lang="ts">
import { useMessagingDeviceToken } from "~/composables/device/use-messaging-device-token";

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

const fcm = useMessagingDeviceToken();

// @@eos
</script>

<template>
  <AppBoxPageWrap class="page--index">
    <AppNavLineSimple />
    <h2>page:index</h2>
    <button
      @click="fcm.destroy$.subscribe()"
      class="t:p-2 t:bg-sky-200 t:rounded-sm t:shadow"
    >
      destroy
    </button>
    <small>
      <pre>fcm tokens: [{{ fcm.tokens.value }}]</pre>
    </small>
  </AppBoxPageWrap>
</template>
