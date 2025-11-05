<template>
  <header class="bg-sky-700 text-white shadow">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
     
      <RouterLink to="/" class="font-bold text-xl">Agence Voyages</RouterLink>

      <!-- Bouton menu mobile -->
      <button
        @click="toggleMenu"
        class="md:hidden focus:outline-none focus:ring-2 focus:ring-white rounded"
      >
        <svg
          v-if="!menuOpen"
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Navigation desktop -->
      <nav class="hidden md:flex space-x-6">
        <RouterLink to="/" class="hover:underline">Accueil</RouterLink>
        <RouterLink to="/forfaits" class="hover:underline">Forfaits</RouterLink>
        <RouterLink to="/apropos" class="hover:underline">À propos</RouterLink>
      
    </nav>
    </div>

    <!-- Menu mobile -->
    <nav v-if="menuOpen" class="md:hidden bg-sky-600 text-white text-center py-4 space-y-2">
      <RouterLink @click="toggleMenu" to="/" class="block py-2 hover:bg-sky-500">Accueil</RouterLink>
      <RouterLink @click="toggleMenu" to="/forfaits" class="block py-2 hover:bg-sky-500">Forfaits</RouterLink>
      <RouterLink @click="toggleMenu" to="/apropos" class="block py-2 hover:bg-sky-500">À propos</RouterLink>
    </nav>
  </header>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";

const menuOpen = ref(false);


function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}
</script>
