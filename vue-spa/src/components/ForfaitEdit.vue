<template>
  <transition name="fade">
    <div
      v-if="visible"
      class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
    >
      <div
        class="bg-white p-8 rounded-2xl shadow-lg w-[600px] max-h-[90vh] overflow-y-auto transform transition-all duration-300 scale-100"
      >
        <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
          Modifier le forfait
        </h2>

        <form @submit.prevent="soumettre" class="space-y-4">
          
          <div>
            <label class="block text-gray-700 font-medium mb-1">Nom du forfait *</label>
            <input
              v-model="form.nom"
              type="text"
              class="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-gray-700 font-medium mb-1">Description *</label>
            <textarea
              v-model="form.description"
              rows="4"
              class="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none"
            ></textarea>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-gray-700 font-medium mb-1">Prix ($)*</label>
              <input
                v-model.number="form.prix"
                type="number"
                class="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>

            <div>
              <label class="block text-gray-700 font-medium mb-1">Catégorie</label>
              <select
                v-model="form.categorie"
                class="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              >
                <option value="Plage">Plage</option>
                <option value="Aventure">Aventure</option>
                <option value="Culture">Culture</option>
                <option value="Croisière">Croisière</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-gray-700 font-medium mb-1">Image (URL)</label>
            <input
              v-model="form.image"
              type="url"
              class="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div class="flex justify-end gap-4 pt-4">
            <button
              type="button"
              @click="fermerModal"
              class="px-5 py-2 bg-gray-400 hover:bg-gray-500 text-white font-medium rounded-lg transition"
            >
              Annuler
            </button>

            <button
              type="submit"
              class="px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch } from "vue";
import axios from "axios";

const props = defineProps({
  forfait: Object,
});
const emit = defineEmits(["forfait-modifie", "fermer"]);

const visible = ref(true);
const form = ref({
  nom: "",
  description: "",
  prix: "",
  categorie: "",
  image: "",
});

watch(
  () => props.forfait,
  (nouveau) => {
    if (nouveau) form.value = { ...nouveau };
  },
  { immediate: true }
);

async function soumettre() {
  try {
    const res = await axios.put(
      `http://localhost:5000/api/forfaits/${form.value.id}`,
      form.value
    );
    emit("forfait-modifie", res.data);
    fermerModal();
    alert("Forfait modifié avec succès !");
  } catch (error) {
    console.error("Erreur modification:", error);
    alert("Erreur lors de la modification du forfait.");
  }
}

function fermerModal() {
  visible.value = false;
  setTimeout(() => emit("fermer"), 300); 
}
</script>

<style scoped>
/* ✨ Animation fade douce */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
