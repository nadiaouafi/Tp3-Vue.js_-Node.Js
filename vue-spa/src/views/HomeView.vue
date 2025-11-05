<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { ref, onMounted } from 'vue'

const router = useRouter()
const forfaits = ref([])
const categories = computed(() => [...new Set(forfaits.value.map(f => f.categorie))])

onMounted(async () => {
  const { data } = await axios.get('http://localhost:4000/api/forfaits')
  forfaits.value = data
})

function goToCategory(cat) {
  router.push(`/forfaits/${encodeURIComponent(cat)}`)
}
</script>

<template>
  <section className="text-center py-16 px-20 bg-gradient-to-r from-sky-100 to-sky-50 rounded-lg shadow">
      <h1 className="text-4xl font-extrabold text-sky-700 mb-6">
        Bienvenue chez Agence Voyages 
      </h1>

      <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-10">
        Découvrez nos forfaits touristiques exclusifs : culture, plage, aventure et plus encore.
      </p>

      <div className="flex justify-center gap-6 mb-10">
        <a
          href="/forfaits"
          className="px-6 py-3 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700 transition"
        >
          Voir nos forfaits
        </a>
      </div>
    
      
    </section>
</template>
