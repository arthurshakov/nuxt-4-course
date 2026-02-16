<template>
  <div>
    <NuxtRouteAnnouncer />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.2s, filter 0.2s;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(10px);
}

.page-enter-to,
.page-leave-from {
  opacity: 1;
}
</style>
