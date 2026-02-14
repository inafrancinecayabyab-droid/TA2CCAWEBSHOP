<template>
  <div>
    <h2>Payment & Delivery</h2>
    <form @submit.prevent="checkout">
      <label>Payment Method</label>
      <select v-model="paymentMethod">
        <option>GCash</option>
        <option>Cash on Delivery</option>
      </select>

      <label>Delivery Option</label>
      <select v-model="deliveryOption">
        <option>Standard</option>
        <option>Express</option>
      </select>

      <button type="submit">Confirm</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const paymentMethod = ref('')
const deliveryOption = ref('')
const router = useRouter()

function checkout() {
  localStorage.removeItem('cart')
  router.push('/confirmation')
}
</script>
