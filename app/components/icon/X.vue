<script setup lang="ts">
const props = defineProps<{ icon: unknown }>();

const reSpriteId = /^x:(.+)$/;
// const reVuetifyIcon = /^\$(.+)$/;

const { $$ } = useNuxtApp();

const isRenderFN = computed(() => !$$.isString(props.icon));
const xsvg = computed(() => String(props.icon).match(reSpriteId)?.[1] ?? null);

// const vuetifyIcon = computed(
//   () => String(props.icon).match(reVuetifyIcon)?.[1] ?? null,
// );
// <VIcon v-else-if="vuetifyIcon" :icon="vuetifyIcon" v-bind="$attrs" />

// @@eos
</script>
<template>
  <component v-if="isRenderFN" :is="props.icon" v-bind="$attrs" />
  <IconSvg v-else-if="xsvg" :icon="xsvg" v-bind="$attrs" />
  <NuxtIcon v-else :name="`${props.icon}`" v-bind="$attrs" />
</template>
