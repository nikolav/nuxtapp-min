<script setup lang="ts">
import { of } from "rxjs";
import { filter, switchMap } from "rxjs/operators";

import { useAppEmitter } from "~/composables/utils/use-app-emitter";

const { $$ } = useNuxtApp();
const emitter$ = useAppEmitter();

useSubscription(
  emitter$
    .pipe(
      filter(
        (event) =>
          $$.config("app.events.EVENT_LOCALE_CHANGE") === event.type &&
          !!event.payload,
      ),
      switchMap((event) => of(String(event.payload))),
    )
    .subscribe((locale) => {
      // localeSaved.value = locale;
    }),
);

// @@eos
</script>

<template>
  <slot />
</template>
