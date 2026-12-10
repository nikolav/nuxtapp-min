<script setup lang="ts">
import { FOO } from "#shared/utils";

definePageMeta({
  layout: "default",
});

// @@eos
</script>

<template>
  <div class="page--index">
    <AppNavLineSimple />
    <h2>page:index</h2>
    <div>
      <small>
        <pre>
          FOO  : [{{ FOO }}]
          MODE : [SSG]
        </pre>
      </small>
    </div>
  </div>
</template>
