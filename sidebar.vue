<template>
  <nav class="sidebar">
    <router-link to="/">Home</router-link>
    <router-link to="/about">About</router-link>
    <router-link to="/products">Products</router-link>
    <router-link to="/cart">Cart</router-link>
    <router-link to="/contact">Contact</router-link>
  </nav>
</template>

<script setup></script>

<style scoped>
.sidebar {
  background: #eee;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
}
.sidebar a { text-decoration: none; font-weight: bold; color: #000; }
.sidebar a.router-link-active { color: #42b883; }
</style>
