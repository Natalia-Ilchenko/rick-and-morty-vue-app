<script setup lang="ts">
  import CharactersList from '@/components/CharactersList.vue';
  import { storeToRefs } from 'pinia'
  import { useFavoritesStore } from '../stores/favorites'

  const favoritesStore = useFavoritesStore()
  const { favorites } = storeToRefs(favoritesStore)
</script>

<template>
  <div class="favoritesContainer">
    <div class="message" v-if="favorites.length === 0">There are no favorite characters yet.</div>
    <CharactersList v-else :characters="favorites" />
  </div>
</template>
