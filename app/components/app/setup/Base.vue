<script setup lang="ts">
import { useAppEmitter } from "~/composables/utils/use-app-emitter";

const { $$ } = useNuxtApp();
const emitter$ = useAppEmitter();

useSubscription(
  emitter$.subscribe((event) => {
    $$.onDebug({ event });
  }),
);

// @@eos
</script>

<template>
  <slot />
</template>
