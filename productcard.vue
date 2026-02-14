<template>
  <div class="product-card">
    <img :src="product.image" :alt="product.name"/>
    <h3>{{ product.name }}</h3>
    <p>₱{{ product.price }}</p>
    <button @click="addToCart">Add to Cart</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const props = defineProps({ product: Object })
const router = useRouter()

function addToCart() {
  let cart = JSON.parse(localStorage.getItem('cart')) || []
  cart.push(props.product)
  localStorage.setItem('cart', JSON.stringify(cart))
  router.push('/cart')
}
</script>

<style scoped>
.product-card {
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
}
.product-card img { max-width: 150px; }
</style>
