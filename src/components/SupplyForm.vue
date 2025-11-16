<template>
  <form @submit.prevent="handleSubmit" class="mb-4">
    <div class="mb-3">
      <label for="supplyName" class="form-label fw-semibold">Food Item</label>
      <input
        id="supplyName"
        v-model="form.name"
        class="form-control"
        type="text"
        required
        :class="{ 'is-invalid': nameError }"
        placeholder="Enter food name"
      />
      <div v-if="nameError" class="invalid-feedback">Name is required.</div>
    </div>

    <div class="mb-3">
      <label for="supplyQuantity" class="form-label fw-semibold">Quantity</label>
      <input
        id="supplyQuantity"
        v-model.number="form.quantity"
        class="form-control"
        type="number"
        min="1"
        required
        :class="{ 'is-invalid': quantityError }"
      />
      <div v-if="quantityError" class="invalid-feedback">
        Quantity must be 1 or more.
      </div>
    </div>

    <div class="mb-3">
      <label for="supplyCost" class="form-label fw-semibold">Cost (₱)</label>
      <input
        id="supplyCost"
        v-model.number="form.cost"
        class="form-control"
        type="number"
        min="0"
        step="0.01"
        required
        :class="{ 'is-invalid': costError }"
        placeholder="Cost per unit"
      />
      <div v-if="costError" class="invalid-feedback">
        Cost cannot be negative.
      </div>
    </div>

    <button type="submit" class="btn btn-success me-2">{{ isEditMode ? 'Update' : 'Add' }} Supply</button>
    <button v-if="isEditMode" type="button" class="btn btn-secondary" @click="$emit('cancel')">Cancel</button>
  </form>
</template>

<script>
import { reactive, watch, computed } from 'vue';

export default {
  name: 'SupplyForm',
  props: {
    initialData: {
      type: Object,
      default: () => ({ id: null, name: '', quantity: 1, cost: 0 }),
    },
  },
  emits: ['submit', 'cancel'],
  setup(props, { emit }) {
    const form = reactive({ ...props.initialData });

    watch(() => props.initialData, (newVal) => {
      Object.assign(form, newVal);
    });

    const isEditMode = computed(() => form.id !== null);
    const nameError = computed(() => !form.name.trim());
    const quantityError = computed(() => form.quantity < 1 || form.quantity === null);
    const costError = computed(() => form.cost < 0 || form.cost === null);

    const handleSubmit = () => {
      if (nameError.value || quantityError.value || costError.value) return;
      emit('submit', { ...form });
    };

    return {
      form,
      handleSubmit,
      isEditMode,
      nameError,
      quantityError,
      costError,
    };
  },
};
</script>

<style scoped>
input.is-invalid {
  border-color: #dc3545;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}
</style>
