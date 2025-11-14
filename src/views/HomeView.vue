<script setup>
  import { watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { getAllCharacters } from '../composables/getAllCharacters'
  import CharactersList from '../components/CharactersList.vue'
  import FiltersContainer from '@/components/FiltersContainer.vue'
  import { ref } from 'vue'


  const route = useRoute()
  const router = useRouter()

  const page = ref(Number(route.query.page) || 1)
  
  const { characters, info, isLoading, error } = getAllCharacters()

  watch(page, (newPage) => {
    router.push({ query: { ...route.query, page: newPage } })
  })

  watch(
    () => route.query.page,
    (newPage) => {
      page.value = Number(newPage) || 1
    }
  )
</script>

<template>
  <FiltersContainer />
  
  <div class="message loading" v-if="isLoading">Loading...</div>
  <div class='message error' v-else-if="error">{{ error }}</div>

  <CharactersList :characters="characters"></CharactersList>
  <v-pagination
    v-model="page"
    class="pagination"
    :length="info.pages"
    rounded="circle"
  ></v-pagination>
</template>

<style>
  .pagination {
    margin: 3rem 0;
  }

  .message {
    text-align: center;
    margin-top: 2rem;
    font-size: 30px;
  }
</style>
