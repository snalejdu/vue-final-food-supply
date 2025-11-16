<template>
  <div class="container text-center my-5">
    <h1 class="mb-3">Welcome to Food Supply Management</h1>
    <p class="lead mb-4">Easily manage your food supplies inventory.</p>
    <router-link to="/supplies" class="btn btn-success btn-lg me-3">Manage Supplies</router-link>
    <router-link to="/api-data" class="btn btn-outline-success btn-lg">View API Data</router-link>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
};
</script>
