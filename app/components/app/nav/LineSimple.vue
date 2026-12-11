<template>
  <div class="component--AppNavLineSimple">
    <div class="flex items-center justify-center gap-sm">
      <NuxtLinkLocale :to="{ name: 'index' }">home</NuxtLinkLocale>
      <NuxtLinkLocale :to="{ name: 'about' }">about</NuxtLinkLocale>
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
