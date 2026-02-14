<template>
  <div>
    <h2>Your Cart</h2>
    <ul>
      <li v-for="(item, i) in cart" :key="i">
        {{ item.name }} - ₱{{ item.price }}
      </li>
    </ul>
    <p>Total: ₱{{ total }}</p>
    <router-link to="/payment">
      <button>Checkout</button>
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const cart = ref(JSON.parse(localStorage.getItem('cart')) || [])
const total = computed(() => cart.value.reduce((sum, item) => sum + item.price, 0))
</script>
