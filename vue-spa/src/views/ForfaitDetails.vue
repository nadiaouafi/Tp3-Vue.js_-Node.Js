<template>
  <div class="p-6">
    <div v-if="chargement" class="text-gray-500">Chargement...</div>
    <div v-else-if="erreur" class="text-red-600">{{ erreur }}</div>

    <div v-else-if="forfait" class="max-w-3xl mx-auto bg-white shadow rounded-lg overflow-hidden">
      <img
        :src="forfait.image"
        :alt="forfait.nom"
        class="w-full h-64 object-cover"
      />
      <div class="p-6">
        <h1 class="text-2xl font-bold text-sky-700 mb-2">
          {{ forfait.nom }}
        </h1>
        <p class="text-gray-600 mb-3">
          Catégorie : <span class="font-semibold">{{ forfait.categorie }}</span>
        </p>
        <p class="text-gray-700 mb-4">
          {{ forfait.description }}
        </p>
        <p class="text-xl font-bold text-emerald-600 mb-6">
          {{ forfait.prix }} $
        </p>

        <div class="flex gap-3">
           <!-- bouton modifier -->
  <button
    class="bg-yellow-600 text-white px-4 py-1 rounded hover:bg-yellow-700 text-sm"
    @click="ouvrirEdition(forfait)"
  >
    Modifier
  </button>

  <!-- formulaire d'édition -->
  <ForfaitEdit
    v-if="formEditVisible"
    :forfait="forfaitEnEdition"
    @forfait-modifie="chargerForfaits"
    @fermer="fermerFormEdit"
  />

          <button
            class="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
            @click="supprimerForfait"
          >
            Supprimer
          </button>

          <button
            class="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 ml-auto"
            @click="$router.push({ name: 'forfaits' })"
          >
            Retour aux forfaits
          </button>
        </div>
      </div>
    </div>

    
    <div
      v-if="editMode"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
        <h2 class="text-xl font-bold text-sky-700 mb-4">
          Modifier le forfait
        </h2>

        <ForfaitForm
          :forfait="forfait"
          @submit="mettreAJourForfait"
          @fermer="editMode = false"
        />
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import ForfaitForm from "../components/ForfaitForm.vue";
import ForfaitEdit from "../components/ForfaitEdit.vue";

export default {
  name: "ForfaitDetails",
  components: { ForfaitForm },
  components: { ForfaitEdit },

  data() {
    return {
      forfait: null,
      chargement: true,
      erreur: null,
      editMode: false,
      formEditVisible: false,
      forfaitEnEdition: null,
    };
  },

  async mounted() {
     
    const id = this.$route.params.id;
    try {
      const res = await axios.get(`http://localhost:5000/api/forfaits/${id}`);
      this.forfait = res.data;
    } catch (error) {
      console.error(error);
      this.erreur = "Impossible de charger ce forfait.";
    } finally {
      this.chargement = false;
    }
  },
  
  


  methods: {
     ouvrirEdition(forfait) {
      this.forfaitEnEdition = forfait;
      this.formEditVisible = true;
    },
    fermerFormEdit() {
      this.formEditVisible = false;
      this.forfaitEnEdition = null;
    },

    async supprimerForfait() {
      if (!confirm("Voulez-vous vraiment supprimer ce forfait ?")) return;

      try {
        await axios.delete(
          `http://localhost:5000/api/forfaits/${this.forfait.id}`
        );
        alert("Forfait supprimé.");
        this.$router.push({ name: "forfaits" });
      } catch (error) {
        console.error("Erreur suppression:", error);
        alert("Erreur lors de la suppression du forfait.");
      }
    },
  },
};
</script>
