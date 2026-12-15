<template>
  <VListItem elevation="1" class="component--AppNavLineSimple pa-2">
    <template #prepend>
      <IconX icon="local:logo-petrol" size="2rem" />
    </template>
    <template #append>
      <div class="t:flex t:items-center t:gap-x-2">
        <VBtn
          :key="item.name"
          v-for="item in [
            { name: 'index', title: 'home' },
            { name: 'about', title: 'about' },
          ]"
          variant="outlined"
          :to="$localePath({ name: item.name })"
          >{{ item.title }}</VBtn
        >
      </div>
    </template>
  </VListItem>
</template>
