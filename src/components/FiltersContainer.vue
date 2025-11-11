<script setup>
  import { ref } from 'vue'

  import { useRoute, useRouter } from 'vue-router'

  const route = useRoute()
  const router = useRouter()

  const selectedSpecies = ref(route.query.species || 'All')
  const name = ref(route.query.name || '')

  const loading = ref(false)
  const loaded = ref(false)

  function onSearchClick() {
    loading.value = true

    setTimeout(() => {
      loading.value = false
      loaded.value = true
      updateQueryParams()
    }, 500)
  }

  function onSpeciesChange(value) {
    selectedSpecies.value = value
    updateQueryParams()
  }

  function updateQueryParams() {
  router.push({
    query: {
      ...route.query,
      species: selectedSpecies.value || undefined,
      name: name.value || undefined,
      page: 1
    }
  })
}
  
</script>

<template>
  <div class="filtersContainer">
    <div class="bySpecies">
      <v-select
        v-model="selectedSpecies"
        label="Select a species"
        :items="['All', 'Human', 'Alien', 'Animal']"
        variant="outlined"
        density="comfortable"
         @update:model-value="onSpeciesChange"
      ></v-select>
    </div>
    
    <div class="byName">
      <v-text-field
        :loading="loading"
        v-model="name"
        label="Type a name"
        class="inputName"
        variant="outlined"
        density="comfortable"
        append-inner-icon="mdi-magnify"
        @click:append-inner="onSearchClick"
      ></v-text-field>
    </div>
  </div>
</template>

<style>
  .filtersContainer {
    width: 100%;
    display: flex;
  }

  .bySpecies {
    width: 20%;
    margin-right: 30px;
  }

  .byName {
    width: 30%;
    display: flex;
  }

  .inputName {
    margin-right: 20px;
  }
</style>
