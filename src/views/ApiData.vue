<template>
  <div class="container my-5">
    <h2 class="mb-4">API Data</h2>
    <p v-if="loading" class="text-info">Loading data...</p>
    <p v-if="error" class="text-danger">{{ error }}</p>

    <ul v-if="data.length > 0" class="list-group rounded shadow-sm">
      <li
        v-for="todo in data"
        :key="todo.id"
        class="list-group-item d-flex justify-content-between align-items-center"
      >
        {{ todo.title }}
        <span :class="['badge rounded-pill', todo.completed ? 'bg-success' : 'bg-warning text-dark']">
          {{ todo.completed ? 'Done' : 'Pending' }}
        </span>
      </li>
    </ul>

    <p v-if="!loading && data.length === 0" class="text-muted">No data available.</p>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';

export default {
  name: 'ApiData',
  setup() {
    const data = ref([]);
    const loading = ref(false);
    const error = ref(null);

    onMounted(async () => {
      loading.value = true;
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos?_limit=10'
        );
        if (!response.ok) throw new Error(`Error: ${response.status}`);
        data.value = await response.json();
      } catch (err) {
        error.value = 'Failed to fetch API data: ' + err.message;
      } finally {
        loading.value = false;
      }
    });

    return {
      data,
      loading,
      error,
    };
  },
};
</script>
