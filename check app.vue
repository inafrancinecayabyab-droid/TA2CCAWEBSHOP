<template>
  <Header />
  <Sidebar />
  <router-view /> <!-- this shows the current page -->
  <Footer />
</template>

<script>
import Header from './components/Header.vue'
import Sidebar from './components/Sidebar.vue'
import Footer from './components/Footer.vue'

export default {
  components: { Header, Sidebar, Footer }
}
</script>
