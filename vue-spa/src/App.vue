<template>
  <div class="min-h-screen flex flex-col bg-slate-50">
    <Header/>
    <main class="flex-1 max-w-6xl mx-auto w-full p-4">
      <RouterView />
    </main>
    <Footer/>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
</script>
..