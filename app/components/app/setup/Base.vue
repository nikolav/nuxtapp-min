<script setup lang="ts">
import { useAppEmitter } from "~/composables/utils/use-app-emitter";

const { $$ } = useNuxtApp();
const emitter$ = useAppEmitter();

useSubscription(
  emitter$.subscribe((event) => {
    $$.onDebug({ event });
  }),
);

useLocalStorage($$.config<string>("app.key.DEVICE_ID")!, () => $$.uuid());

// @@eos
</script>

<template>
  <slot />
</template>
