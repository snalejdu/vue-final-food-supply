<template>
  <div class="container my-5">
    <div class="card p-4 rounded shadow-sm">
      <h2 class="mb-4">Manage Food Supplies</h2>

      <supply-form
        v-if="formVisible"
        :initialData="currentSupply"
        @submit="onSubmit"
        @cancel="cancelEdit"
      />

      <button v-if="!formVisible" @click="showFormAdd" class="btn btn-success mb-4">
        Add New Supply
      </button>

      <supply-list
        :supplies="supplies"
        @edit="editSupply"
        @delete="deleteSupply"
      />
    </div>
  </div>
</template>

<script>
import { ref, watch, onMounted } from 'vue';
import SupplyForm from '../components/SupplyForm.vue';
import SupplyList from '../components/SupplyList.vue';

export default {
  name: 'SuppliesPage',
  components: { SupplyForm, SupplyList },

  setup() {
    const supplies = ref([]);
    const currentSupply = ref(null);
    const formVisible = ref(false);
    const LS_KEY = 'food_supply_management_supplies';

    onMounted(() => {
      const stored = localStorage.getItem(LS_KEY);
      if (stored) {
        try {
          supplies.value = JSON.parse(stored);
        } catch {
          supplies.value = [];
        }
      }
    });

    watch(supplies, (newItems) => {
      localStorage.setItem(LS_KEY, JSON.stringify(newItems));
    }, { deep: true });

    const showFormAdd = () => {
      currentSupply.value = { id: null, name: '', quantity: 1, cost: 0 };
      formVisible.value = true;
    };

    const onSubmit = (supply) => {
      if (supply.id === null) {
        supply.id = Date.now();
        supplies.value.push(supply);
      } else {
        const idx = supplies.value.findIndex((item) => item.id === supply.id);
        if (idx !== -1) supplies.value[idx] = supply;
      }
      formVisible.value = false;
      currentSupply.value = null;
    };

    const editSupply = (supply) => {
      currentSupply.value = { ...supply };
      formVisible.value = true;
    };

    const cancelEdit = () => {
      formVisible.value = false;
      currentSupply.value = null;
    };

    const deleteSupply = (id) => {
      if (confirm('Are you sure you want to delete this supply?')) {
        supplies.value = supplies.value.filter((item) => item.id !== id);
      }
    };

    return {
      supplies,
      currentSupply,
      formVisible,
      showFormAdd,
      onSubmit,
      editSupply,
      cancelEdit,
      deleteSupply,
    };
  },
};
</script>
