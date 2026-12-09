<template>
  <div class="component--AppNavLineSimple">
    <div class="flex items-center justify-center gap-sm">
      <NuxtLink :to="{ name: 'index' }">home</NuxtLink>
      <NuxtLink :to="{ name: 'about' }">about</NuxtLink>
    </div>
    <hr />
  </div>
</template>

<style lang="scss" scoped>
.flex {
  display: flex;
}
.items-center {
  align-items: center;
}
.gap-sm {
  gap: 0.33em;
}
.justify-center {
  justify-content: center;
}
</style>
