import { ref, onMounted } from 'vue'

export function getCharacter(id) {
  const character = ref({})
  const isLoading = ref(true)
  const error = ref(null)
  
  
  const fetchSingleCharacter = async () => {
    try {
      const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`)

      if (!res.ok) throw new Error('Error while fetching a character')

      const data = await res.json()
      
      character.value = data
    } catch (err) {
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  onMounted(fetchSingleCharacter)


  return { character, isLoading, error, fetchSingleCharacter }
}
