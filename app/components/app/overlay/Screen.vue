<script setup lang="ts">
const props = defineProps<{ propsWrap?: any; propsContent?: any }>();
const { $$ } = useNuxtApp();
// @@eos
</script>

<template>
  <VDialog
    class="component--AppOverlayScreen"
    fullscreen
    :scrim="false"
    :transition="$$.config('app.ui.DEFAULT_TRANSITION')!"
    :content-props="props.propsContent"
  >
    <VSheet
      tile
      elevation="0"
      class="app-container-reset t:bg-v-surface"
      v-bind="props.propsWrap"
    >
      <slot />
    </VSheet>
  </VDialog>
</template>
