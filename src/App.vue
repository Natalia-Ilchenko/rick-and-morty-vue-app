<script setup lang="ts">
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
</script>

<template>
  <div class="app-container">
    <header>
      <Header/>
    </header>
  
    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
  .app-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  header {
    height: 90px;
    margin-bottom: 2rem;
    flex-shrink: 0;
    width: 100%;
    line-height: 1.5;
    background-color: #e4a788;
  }

  main {
    flex-grow: 1;
    min-height: calc(100vh - 90px);
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
  }
</style>
