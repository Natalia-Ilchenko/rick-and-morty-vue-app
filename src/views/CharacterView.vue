<script setup>
  import { useRoute } from 'vue-router'
  import { getCharacter } from '../composables/getCharacter'
  import FavoriteButton from '../components/FavoriteButton.vue'

  const route = useRoute()
  const id = Number(route.params.id)

  const { character, isLoading, error } = getCharacter(id)

</script>

<template>
  <div class="message" v-if="isLoading">Loading...</div>
  <div class="message" v-else-if="error">{{error}}</div>

  <div v-else class="infoContainer">
    <div class="imageContainer">
      <img :src="character.image" :alt="character.name" class="image" />
      <FavoriteButton :character="character" />
    </div>
    <div class="infoSection">
      <div class="info">
        <h1>{{ character.name }}</h1>
        <p>
          <span>{{ character.species }}</span> - <span>{{ character.status }}</span>
        </p>
        <p> Last known location: <span>{{ character.location.name }}</span></p>
        <p> First seen in: <span>{{ character.episode[0] }}</span></p>
      </div>
    </div>

  </div>
</template>

<style>
  .infoContainer{
    border: 1px solid #44281d;
    border-radius: 5px;
    display: flex;
    padding: 30px;
    max-width: 1280px;
    margin: 0 auto;
    width: 100%;

    .addToFavButton {
      position: absolute;
    }
  }

  .imageContainer {
    margin-right: 40px;
    width: 50%;
    position: relative;

    img {
      width: 100%;
    }
  }

  .infoSection {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
  }

  .info {
    p {
      font-weight: 700;
      font-size: 20px;
    }
  }
</style>
