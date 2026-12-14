<script setup lang="ts">
const props = defineProps<{ icon: unknown }>();

const reSpriteId = /^x:(.+)$/;

const { $$ } = useNuxtApp();

const isRenderFN = computed(() => !$$.isString(props.icon));
const xsvg = computed(() => String(props.icon).match(reSpriteId)?.[1] ?? null);
const vuetifyIcon = computed(() =>
  String(props.icon).startsWith("$") ? `${props.icon}` : null,
);

// @@eos
</script>
<template>
  <component v-if="isRenderFN" :is="props.icon" />
  <IconSvg v-else-if="xsvg" :icon="xsvg" />
  <VIcon v-else-if="vuetifyIcon" :icon="vuetifyIcon" />
  <NuxtIcon v-else :name="`${props.icon}`" />
</template>
