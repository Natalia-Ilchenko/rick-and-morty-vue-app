import { ref, type Ref } from 'vue'
import { defineStore } from 'pinia'

export type Character = { 
  id: number
  image: string;
  name: string;
  species: string;
  status: string;
}

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites: Ref<Character[]> = ref([])
  const isLoading = ref(true)
  
  function toggleFavorites(character: Character) {
    if (!character || !character.id) return

    const index = favorites.value.findIndex((charact) => charact.id === character.id)

    if (index === -1) {
      favorites.value.push(character)
      isLoading.value = false
    } else {
      favorites.value.splice(index, 1)
      isLoading.value = false
    }
  }

  return { favorites, toggleFavorites }
},
  {
    persist: true
  }
)
