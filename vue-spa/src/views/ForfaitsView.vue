<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold text-sky-700 mb-6">Nos Forfaits</h1>

     <button @click="ouvrirAjout" class="mt-3 bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700 mb-6">
      Ajouter un forfait
    </button>

    
    <div v-if="formVisible" class="overlay">
      <div class="modal">
        <ForfaitForm
          :forfait="forfaitEnEdition"
          @forfait-ajoute="ajouterForfait"
          @forfait-modifie="modifierForfait"
          @fermer="formVisible = false"
        />
      </div>
    </div>

    <div v-if="erreur" class="text-red-600">{{ erreur }}</div>

    <div v-if="forfaits.length === 0" class="text-gray-500">Aucun forfait disponible.</div>

    
    <div class="grid md:grid-cols-3 gap-6">
      <div
        v-for="forfait in forfaits"
        :key="forfait.id"
        class="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition"
      >
        <img :src="forfait.image" :alt="forfait.nom" class="w-full h-48 object-cover" />
        <div class="p-4">
          <h2 class="text-lg font-bold text-sky-700">{{ forfait.nom }}</h2>
          <p class="text-gray-600 mb-2">{{ forfait.description }}</p>
          <p class="font-semibold">{{ forfait.prix }} $</p>
          <button
            class="mt-3 inline-block bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-sm"
            @click="voirDetails(forfait.id)"
            >
                 Détails
          </button>

        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { useRouter } from "vue-router";
import ForfaitForm from "../components/ForfaitForm.vue";

export default {
  components: { ForfaitForm },
  data() {
    return {
      forfaits: [],
      formVisible: false,
      erreur: null,
    };
  },

  setup() {
    const router = useRouter(); 
    return { router };
  },

  mounted() {
    this.chargerForfaits();
  },

  methods: {
    async chargerForfaits() {
      try {
        const res = await axios.get("http://localhost:5000/api/forfaits");
        this.forfaits = res.data;
      } catch (error) {
        console.error("Erreur chargement forfaits:", error);
        this.erreur = "Impossible de charger les forfaits.";
      }
    },

     ouvrirAjout() {
      this.forfaitEnEdition = null; // mode ajout
      this.formVisible = true;
    },

    ouvrirEdition(forfait) {
      this.forfaitEnEdition = { ...forfait }; // mode modification
      this.formVisible = true;
    },

    fermerFormulaire() {
      this.formVisible = false;
      this.forfaitEnEdition = null;
    },

    async ajouterForfait(nouveauForfait) {
      try {
        const response = await axios.post(
          "http://localhost:5000/api/forfaits",
          nouveauForfait
        );
        console.log("Forfait ajouté:", response.data);
        alert("Forfait ajouté avec succès !");
        this.formVisible = false;
        this.chargerForfaits(); 
      } catch (error) {
        console.error("Erreur lors de l'ajout:", error);
        alert("Erreur lors de l’ajout du forfait");
      }
    },

    async modifierForfait(data) {
      await axios.put(
        `http://localhost:5000/api/forfaits/${id}`,data);
      this.chargerForfaits();
      this.fermerFormulaire();
    },

    
    voirDetails(id) {
      console.log("Naviguer vers le forfait ID:", id);
      this.$router.push({ name: "forfait-detail", params: { id } });
    },
  },
};
</script>



