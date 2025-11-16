<template>
  <div class="min-vh-100 d-flex flex-column">
    <Navbar />

    <main class="flex-fill">
      <router-view />
    </main>

    <FooterNi />
  </div>
</template>

<script>
import Navbar from './components/NavBar.vue';
import FooterNi from './components/FooterNi.vue';

export default {
  name: 'App',
  components: { Navbar, FooterNi },
};
</script>

<style>
body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
