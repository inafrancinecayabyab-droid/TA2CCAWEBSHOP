import { createRouter, createWebHistory } from 'vue-router';
import Home from './views/Home.vue';
import About from './views/About.vue';
import Products from './views/Products.vue';
import Cart from './views/Cart.vue';
import Contact from './views/Contact.vue';
import Payment from './views/Payment.vue';
import Confirmation from './views/Confirmation.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/products', component: Products },
  { path: '/cart', component: Cart },
  { path: '/contact', component: Contact },
  { path: '/payment', component: Payment },
  { path: '/confirmation', component: Confirmation }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
