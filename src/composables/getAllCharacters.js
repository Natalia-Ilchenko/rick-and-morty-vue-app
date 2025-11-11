import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'


export function getAllCharacters() {
  const characters = ref([])
  const info = ref({})
  const isLoading = ref(true)
  const error = ref(null)
  const route = useRoute()

  const fetchCharacters = async () => {
    isLoading.value = true
    error.value = null
    const params = new URLSearchParams()
    
    try {
      if (route.query.species && route.query.species !== 'All') {
        params.append('species', route.query.species)
      }
      if (route.query.name) {
        params.append('name', route.query.name)
      }
      if (route.query.page) {
        params.append('page', route.query.page)
      }
      
      const url = `https://rickandmortyapi.com/api/character?${params.toString()}`

      const res = await fetch(url)

      if (!res.ok) throw new Error('Error while fetching all characters')

      const data = await res.json()
      
      characters.value = data.results || []
      info.value = data.info || {}
    } catch (err) {
      error.value = err.message
      characters.value = []
      info.value = {}
    } finally {
      isLoading.value = false
    }
  }

  onMounted(fetchCharacters)

  watch(
    () => route.query,
    () => {
      fetchCharacters()
    },
    { deep: true }
  )


  return { characters, info, isLoading, error }
}
