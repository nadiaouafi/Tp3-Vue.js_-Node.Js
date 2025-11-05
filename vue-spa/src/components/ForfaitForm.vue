<template>
  <div class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
    <div class="bg-white p-8 rounded-2xl shadow-lg w-[600px] max-h-[90vh] overflow-y-auto">
      <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
  {{ forfait ? "Modifier le forfait" : "Ajouter un nouveau forfait" }}
</h2>

      <form @submit.prevent="soumettre" class="space-y-4">
        <div>
          <label class="block text-gray-700 font-medium mb-1">Nom du forfait *</label>
          <input
            v-model="form.nom"
            type="text"
            class="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            placeholder="Ex: Séjour à Paris"
            required
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1">Description *</label>
          <textarea
            v-model="form.description"
            rows="4"
            class="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none"
            placeholder="Décrivez le forfait..."
            required
          ></textarea>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-gray-700 font-medium mb-1">Prix ($)*</label>
            <input
              v-model.number="form.prix"
              type="number"
              class="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Ex: 1299"
              required
            />
          </div>

          <div>
            <label class="block text-gray-700 font-medium mb-1">Catégorie</label>
            <select
              v-model="form.categorie"
              class="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option value="">Choisir une catégorie</option>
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
            placeholder="https://exemple.com/photo.jpg"
          />
        </div>

        <div class="flex justify-end gap-4 pt-4">
          <button
            type="button"
            @click="$emit('fermer')"
            class="px-5 py-2 bg-gray-400 hover:bg-gray-500 text-white font-medium rounded-lg transition"
          >
            Annuler
          </button>
          <button
  type="submit"
  class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
>
  {{ forfait ? "Enregistrer" : "Ajouter" }}
</button>

        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

// ✅ On déclare les événements comme avant
const emit = defineEmits(["forfait-ajoute", "fermer", "forfait-modifie"]);

// ✅ On déclare une prop "forfait" (pour la modification)
const props = defineProps({
  forfait: {
    type: Object,
    default: null,
  },
});

// ✅ Données du formulaire
const form = ref({
  nom: "",
  description: "",
  prix: "",
  categorie: "",
  image: "",
});

// ✅ Si on reçoit un forfait, on pré-remplit le formulaire
watch(
  () => props.forfait,
  (nouveau) => {
    if (nouveau) {
      form.value = {
        nom: nouveau.nom || "",
        description: nouveau.description || "",
        prix: nouveau.prix || "",
        categorie: nouveau.categorie || "",
        image: nouveau.image || "",
      };
    }
  },
  { immediate: true } // important : pour remplir dès l’ouverture
);

// ✅ Soumission du formulaire
function soumettre() {
  if (!form.value.nom || !form.value.description || !form.value.prix) {
    alert("Tous les champs requis doivent être remplis !");
    return;
  }

  // Si on modifie un forfait existant
  if (props.forfait) {
    emit("forfait-modifie", { ...form.value });
  } else {
    // Si on ajoute un nouveau forfait
    emit("forfait-ajoute", { ...form.value });
  }

  // Réinitialisation si c'était un ajout
  if (!props.forfait) {
    form.value = { nom: "", description: "", prix: "", categorie: "", image: "" };
  }
}
</script>

