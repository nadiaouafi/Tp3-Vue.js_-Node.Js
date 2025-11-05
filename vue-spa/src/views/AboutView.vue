<template>
  <div className="py-12 max-w-6xl mx-auto px-6">
      
      <h1 className="text-3xl font-bold text-sky-700 mb-4 text-center">
        À propos de notre agence
      </h1>
      <p className="text-gray-700 mb-4 text-center max-w-3xl mx-auto">
        Depuis plus de 20 ans, <span className="font-semibold">Agence Voyages</span> vous accompagne
        dans la réalisation de vos rêves d’évasion. Que vous soyez amateur de culture,
        passionné d’aventure ou en quête de détente sur les plus belles plages du monde,
        nous avons un forfait adapté à vos besoins.
      </p>
      <p className="text-gray-700 mb-4 text-center max-w-3xl mx-auto">
        Notre mission : offrir des expériences de voyage uniques, personnalisées et accessibles,
        en mettant l’accent sur la qualité du service et la satisfaction de nos clients.
      </p>
      <p className="text-gray-700 text-center max-w-3xl mx-auto">
        Pour toute information, contactez-nous : <br />
        <span className="font-semibold">Email :</span> contact@agencevoyages.com <br />
        <span className="font-semibold">Téléphone :</span> +1 (514) 123-4567
      </p>

      <p className="text-center text-3xl font-bold text-sky-700 mb-4 mt-10">
        ✨ Voyagez autrement avec notre agence ✨
      </p>
      <p className="text-center text-gray-700 font-semibold mb-12">
        "Des destinations de rêve, un service personnalisé et des souvenirs inoubliables.
        Avec nous, chaque destination devient une expérience unique, pensée pour vous."
      </p>

      
      <section className="grid md:grid-cols-2 gap-10">
       
        <div>
          <h2 className="text-2xl font-bold mb-4 text-sky-700 text-center md:text-left">
            Notre compagnie
          </h2>
          <p className="text-gray-600 text-sm mb-6 text-justify">
            Agence Voyages est en affaire depuis 1950. Nous sommes situés à
            Montréal et Longueuil dans la province de Québec au Canada. Agence Voyages
            connu et respecté dans l'industrie du
            tourisme, depuis plus d'un demi-siècle grâce à la confiance que nos
            clients nous accordent.
          </p>

         
          <div className="mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-sky-700">
              🎯 Mission
            </h3>
            <p className="text-gray-600 text-sm mt-2">
              Notre mission, en tant qu’agence de voyages, est de rester LA
              référence pour vous inspirer, vous faciliter et vous conseiller
              efficacement vers toutes destinations grâce à notre équipe de
              professionnels expérimentés et passionnés.
            </p>
          </div>

        
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2 text-sky-700">
              💬 Vision
            </h3>
            <p className="text-gray-600 text-sm mt-2">
              Le voyage représente l’une des activités les plus enrichissantes
              d’une vie. Nous avons à cœur de simplifier toutes les étapes des
              projets de voyages, du rêve à la réalité, afin de multiplier les
              expériences de voyages et d’en faire le mode de vie de nos clients.
            </p>
          </div>
        </div>

     
        <div>
          <h3 className="text-2xl font-bold mb-4 text-sky-700 text-center md:text-left">
            Valeurs
          </h3>
          <ul className="space-y-4 text-sm text-gray-600">
            <li>
              <span className="font-semibold text-sky-700">Passion :</span> La passion du voyage est notre raison d’être, nous l'avons et nous voulons la partager.
            </li>
            <li>
              <span className="font-semibold text-sky-700">Transparence :</span> Avec honnêteté, nous informons de manière juste nos clients, notre équipe et nos fournisseurs.
            </li>
            <li>
              <span className="font-semibold text-sky-700">Efficacité :</span> Notre rapidité d’exécution nous démarque de la concurrence.
            </li>
            <li>
              <span className="font-semibold text-sky-700">Esprit d’équipe :</span> Partage des expériences et des compétences pour un environnement de travail enrichissant.
            </li>
          </ul>
        </div>
      </section>
    </div>
</template>

<script>
export default {
  name: "AboutView",
};
</script>
