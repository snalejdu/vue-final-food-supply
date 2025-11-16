<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
    <div class="container">
      <router-link class="navbar-brand fw-bold" to="/">FoodSupplyMgmt</router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item" v-for="link in links" :key="link.name">
            <router-link
              :to="link.to"
              class="nav-link"
              active-class="active"
              exact
            >
              {{ link.name }}
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'NavBar',
  props: {
    links: {
      type: Array,
      default: () => [
        { name: 'Home', to: '/' },
        { name: 'Supplies', to: '/supplies' },
        { name: 'API Data', to: '/api-data' },
      ],
    },
  },
};
</script>

<style scoped>
.nav-link.active {
  border-bottom: 2px solid #d1e7dd;
  font-weight: 600;
}
</style>
