<template>
  <div class="component--AppNavLineSimple">
    <div class="t:flex t:justify-end t:items-center t:gap-x-4 t:pe-2">
      <NuxtLinkLocale :to="{ name: 'index' }">home</NuxtLinkLocale>
      <NuxtLinkLocale :to="{ name: 'about' }">about</NuxtLinkLocale>
    </div>
    <hr />
  </div>
</template>
