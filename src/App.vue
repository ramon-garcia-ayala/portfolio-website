<template>
  <AppHeader />
  <main>
    <RouterView />
  </main>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue'
</script>

<style>
main {
  padding-top: var(--header-height);
}
</style>
