<script setup lang="ts">
import { useAppEmitter } from "~/composables/utils/use-app-emitter";

const { $$ } = useNuxtApp();
const preferredDark = usePreferredDark();
const i18n = useI18n();

const emitter$ = useAppEmitter();

watchEffect(() => {
  emitter$.next(<TEventApp>{
    type: $$.config("app.events.EVENT_LOCALE_CHANGE"),
    payload: i18n.locale.value,
  });
});

watchEffect(() => {
  emitter$.next(<TEventApp>{
    type: $$.config("app.events.EVENT_PREFERRED_DARK"),
    payload: preferredDark.value,
  });
});

onNuxtReady(async () => {
  emitter$.next(<TEventApp>{ type: $$.config("app.events.EVENT_NUXT_READY") });
});

// @@eos
</script>

<template>
  <slot />
</template>
