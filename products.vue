<template>
  <div class="products">
    <ProductCard v-for="(product, i) in products" :key="i" :product="product"/>
  </div>
</template>

<script setup>
import ProductCard from '../components/ProductCard.vue'
const products = [
  { name: "Body Suit", price: 799, image: "/assets/firstimage.jpg" },
  { name: "Top Wear", price: 499, image: "/assets/secondimage.jpg" },
  { name: "Bottom Wear", price: 699, image: "/assets/thirdimage.jpg" }
]
</script>

<style scoped>
.products { display: flex; gap: 20px; flex-wrap: wrap; }
</style>
