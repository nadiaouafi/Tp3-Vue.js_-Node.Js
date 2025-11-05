<template>
  <section class="py-10 px-6 max-w-7xl mx-auto">
    <h1 class="text-3xl font-bold text-sky-700 mb-8 text-center">
      Nos Forfaits de Voyage
    </h1>

    <div
      v-if="forfaits.length === 0"
      class="text-gray-500 text-center text-lg"
    >
      Aucun forfait disponible.
    </div>

    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
    >
      <div
        v-for="f in forfaits"
        :key="f.id"
        class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden"
      >
        <img
          :src="f.image"
          :alt="f.nom"
          class="w-full h-48 object-cover"
        />

        <div class="p-6 flex flex-col justify-between h-[250px]">
          <div>
            <h3 class="text-xl font-semibold text-sky-800">{{ f.nom }}</h3>
            <p class="text-gray-600 mt-2 text-sm line-clamp-3">
              {{ f.description }}
            </p>
          </div>

          <div class="flex justify-between items-center mt-4">
            <p class="text-green-700 font-bold text-lg">{{ f.prix }} $</p>
            <span
              class="bg-sky-100 text-sky-800 px-3 py-1 rounded-full text-sm capitalize"
            >
              {{ f.categorie }}
            </span>
          </div>

          <div class="flex justify-between mt-4">
            <button
              @click="$emit('modifier', f)"
              class="text-yellow-600 hover:text-yellow-800 font-semibold"
            >
              ✏️ Modifier
            </button>
            <button
              @click="$emit('supprimer', f.id)"
              class="text-red-600 hover:text-red-800 font-semibold"
            >
              🗑 Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { defineProps } from "vue";

defineProps({
  forfaits: {
    type: Array,
    required: true,
  },
});
</script>
