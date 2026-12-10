<script setup lang="ts">
// Dark plugin auto handles components and ui dark mode
// handle dark mode for tailwind; @dark set html.<darkRootClass>

import { filter, map } from "rxjs/operators";

import { darkRootClass, twPrefix } from "~/config/vars.env.public";
import { useAppEmitter } from "~/composables/utils/use-app-emitter";

const { $$ } = useNuxtApp();
const emitter$ = useAppEmitter();

const preferredDarkClass = useObservable(
  emitter$.pipe(
    filter((event) => $$.config("events.EVENT_PREFERRED_DARK") === event.type),
    map((event) =>
      true === event.payload ? `${twPrefix}${darkRootClass}` : "",
    ),
  ),
);

useHead(() => ({
  htmlAttrs: {
    class: preferredDarkClass.value,
  },
}));

// @@eos
</script>

<template>
  <slot />
</template>
