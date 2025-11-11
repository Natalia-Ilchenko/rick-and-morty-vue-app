<script setup lang='ts'>
  import FavoriteButton from '../components/FavoriteButton.vue'

  defineProps<{
    character: {
      image: string,
      name: string,
      id: number,
      species: string,
      status: string
    }
  }>()
</script>

<template>
  <div class="character-card">
    <RouterLink :to="`/character/${character.id}`">
      <img :src="character.image" :alt="character.name" width="215px" height="215px" />
      <h3>{{ character.name }}</h3>
      <p>{{ character.species }}</p>
      <p>{{ character.status }}</p>
    </RouterLink>

    <FavoriteButton :character="character" />
  </div>

</template>

<style>
  .character-card{
    border: 1px solid #44281d;
    border-radius: 5px;
    padding: 15px;

    img {
      width: 100%;
    }

    &:hover {
      box-shadow: 0 0 11px rgba(33, 33, 33, 0.3);
      cursor: pointer;
    }
  }

  button {
    margin-top: 10px;
  }
</style>
