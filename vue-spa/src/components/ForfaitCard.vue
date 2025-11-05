<template>
  <article class="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
    <img v-if="forfait.image" :src="forfait.image" :alt="forfait.nom"
         class="w-full h-40 object-cover rounded mb-3" />
    <h4 class="text-lg font-semibold text-sky-700">{{ forfait.nom }}</h4>
    <p class="text-gray-600 my-2 line-clamp-3">{{ forfait.description }}</p>
    <p class="text-sm text-gray-500">Catégorie : <b>{{ forfait.categorie }}</b></p>
    <p class="text-green-700 font-bold mt-2">{{ formatPrice(forfait.prix) }}</p>

    <div class="mt-auto pt-4 flex gap-2">
      <button class="px-3 py-2 rounded border border-yellow-500 text-yellow-700 hover:bg-yellow-50"
              @click="$emit('edit', forfait)">
        Modifier
      </button>
      <button class="px-3 py-2 rounded border border-red-500 text-red-700 hover:bg-red-50"
              @click="$emit('remove', forfait.id)">
        Supprimer
      </button>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({ forfait: { type: Object, required: true } });

function formatPrice(p) {
  return new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD" }).format(p ?? 0);
}
</script>
