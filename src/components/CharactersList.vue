<script setup lang="ts">
import {type Character} from '../stores/favorites.ts'
defineProps<{
  characters: Character[]
}>()

import CharacterCard from './CharacterCard.vue'
</script>


<template>
  <div class="charactersContainer">
      <CharacterCard
        v-for="character in characters"
        :key="character.id"
        :character="character"
      />
  </div>
</template>

<style>
  .charactersContainer {
    display: grid;
    grid: auto-flow / 1fr 1fr 1fr 1fr;
    row-gap: 40px;
    column-gap: 5%
  }
</style>
