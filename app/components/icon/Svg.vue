<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    icon: string;
    size?: string | number;
    label?: string;
  }>(),
  {
    size: "1em",
  },
);

const { $$ } = useNuxtApp();

const href = computed(() => `/app-icons.svg#${props.icon}`);

const normalizedSize = computed(() =>
  $$.isNumeric(props.size) ? `${props.size}px` : props.size,
);

const decorative = computed(() => !props.label);
</script>

<template>
  <svg
    :width="normalizedSize"
    :height="normalizedSize"
    :aria-hidden="decorative ? 'true' : undefined"
    :aria-label="props.label"
    :role="props.label ? 'img' : undefined"
    class="t-inline-block t-shrink-0 t-align-middle"
  >
    <use :href />
  </svg>
</template>
