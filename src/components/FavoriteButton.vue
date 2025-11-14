<script setup>
  import HeartIcon from '../assets/heart.svg'
  import { computed } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useFavoritesStore } from '../stores/favorites'

  const props = defineProps({
    character: {
      type: Object,
      required: true
    }
  })

  const favoritesStore = useFavoritesStore()
  const { favorites } = storeToRefs(favoritesStore)

  const isFavorite = computed(() =>
    favorites.value.some((char) => char.id === props.character.id)
  )

  function toggleFav() {
    favoritesStore.toggleFavorites(props.character)
  }
</script>


<template>
  <button @click.stop="toggleFav" class="addToFavButton">
    <span>
      {{ isFavorite ? 'Remove from Favorites' : 'Add to Favorites' }}
    </span>
    <HeartIcon :class="{ favorite: isFavorite }" width="100%" height="100%"/>
  </button>
</template>

<style>
  .addToFavButton {
    display: flex;
    align-items: center;
    width: 215px;
    height: 40px;
    background-color: white;
    border-radius: 5px;
    padding: 5px;
    top: 10px;
    right: 10px;
    outline: none;
    border: 1px solid #44281d;

    span {
      width: 80%;
    }

    svg {
      width: 20%;
    }
    
    :hover {
      cursor: pointer;
    }
  }

  .favorite {
    stroke: #44281d;
    fill: #e89ac7;
  }
</style>
