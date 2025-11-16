<template>
  <div>
    <h3 class="mb-4">Food Supply List</h3>

    <p v-if="supplies.length === 0" class="text-muted fs-5">No food supplies added yet.</p>

    <table v-else class="table table-hover rounded shadow-sm bg-white">
      <thead class="table-success">
        <tr>
          <th>Food Item</th>
          <th>Quantity</th>
          <th>Cost Per Unit (₱)</th>
          <th>Total Cost (₱)</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in supplies" :key="item.id">
          <td>{{ item.name }}</td>
          <td>{{ item.quantity }}</td>
          <td>{{ item.cost.toFixed(2) }}</td>
          <td>{{ (item.quantity * item.cost).toFixed(2) }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="$emit('edit', item)">Edit</button>
            <button class="btn btn-sm btn-danger" @click="$emit('delete', item.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="supplies.length > 0" class="text-end mt-3 fw-bold fs-5">
      Total Inventory Cost: ₱{{ totalCost.toFixed(2) }}
    </p>
  </div>
</template>

<script>
import { computed } from 'vue';

export default {
  name: 'SupplyList',
  props: {
    supplies: {
      type: Array,
      required: true,
    },
  },
  emits: ['edit', 'delete'],
  setup(props) {
    const totalCost = computed(() =>
      props.supplies.reduce((acc, s) => acc + s.cost * s.quantity, 0)
    );

    return { totalCost };
  },
};
</script>

<style scoped>
.table-hover tbody tr:hover {
  background-color: #e6f4ea;
}
</style>
