import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import SuppliesPage from '../views/SuppliesPage.vue';
import ApiData from '../views/ApiData.vue';


const routes = [
  { path: '/', name: 'HomePage', component: HomePage },
  { path: '/supplies', name: 'SuppliesPage', component: SuppliesPage },
  { path: '/api-data', name: 'ApiData', component: ApiData },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
