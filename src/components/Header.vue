<script setup lang="ts">
  import { useFavoritesStore } from '../stores/favorites'
  import { storeToRefs } from 'pinia'
  import HeartIcon from '../assets/heart.svg'

  const favoritesStore = useFavoritesStore()
  const { favorites } = storeToRefs(favoritesStore)
</script>

<template>
  <div class="headerContainer">
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/favorites">
        <div class="favoritesCounter">{{ favorites.length }} favorites <HeartIcon /></div>
      </RouterLink>
    </nav>

  </div>
</template>

<style>
  nav {
    width: 100%;
    font-size: 18px;
    text-align: center;
    display: flex;
    justify-content: space-between;
  }

  nav a.router-link-exact-active {
    background-color: #44281d;
    color: #f0e14a;
  }

  nav a {
    width: fit-content;
    display: inline-block;
    color: #44281d;
    padding: 0 1rem;
    border-radius: 5px;
   
    &:hover {
      background-color: #44281d;
      color: #f0e14a;
    }
  } 

  .headerContainer {
    max-width: 1280px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    padding: 2rem 0;
    margin-bottom: 2rem;
  }

  .favoritesCounter {
    display: flex;
    align-items: center;
    width: 100%;

    svg {
      width: 20px;
      height: 20px;
      margin-left: 10px;
      fill: #e89ac7;
      stroke: #44281d;
    }
  }
</style>
