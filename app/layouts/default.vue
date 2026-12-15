<template>
  <AppBoxLayoutWrap class="layout--defaut">
    <VMain>
      <slot />
    </VMain>
    <VFooter
      app
      color="primary-darken-1"
      elevation="1"
      height="48"
      class="t:flex t:justify-center"
    >
      <IconX
        icon="local:logo-nikolav"
        size="1rem"
        class="t:text-v-on-primary/50"
      />
    </VFooter>
  </AppBoxLayoutWrap>
</template>
