




/* =============================================================
   LES FICHES DU GUIDE

   Chaque fiche est un bloc entre accolades { }, séparé du suivant
   par une virgule. Pour en ajouter une, copiez ce modèle :

     {
       titre: "Le titre de votre fiche",
       categorie: "Vie pratique",
       texte: "Votre conseil, en une ou deux phrases.",
       auteur: "Votre prénom"
     },

   Catégories disponibles :
     "Vie pratique"   "Études"   "Transport"   "Bons plans"

   ATTENTION
     - Ne supprimez ni le crochet [ du début, ni le ]; de la fin.
     - Chaque bloc se termine par une virgule, accolade comprise : },
     - Si votre texte contient une apostrophe, tout va bien :
       les guillemets utilisés ici sont des guillemets droits ".
   ============================================================= */

const FICHES = [

  {
    titre: "La salle de travail du premier",
    categorie: "Études",
    texte: "Silencieuse jusqu'à 16h, beaucoup moins après. Si vous avez un partiel à réviser, venez le matin.",
    auteur: "L'équipe pédagogique"
  },

  {
    titre: "Organiser ses révisions efficacement",
    categorie: "Méthodes de travail",
    texte: "Diviser vos séances de travail en blocs de 45 minutes suivis d'une pause de 10 minutes. Rédiger des fiches synthétiques pour les formules clés et refaites les exercices sans regarder la correction afin de mieux mémoriser.",
    auteur: "Amna"
  },

  {
    titre: "Mieux organiser son quotidien",
    categorie: "Vie pratique",
    texte: "Préparer chaque soir une petite liste de trois priorités pour le lendemain. Cela vous aidera à mieux gérer votre temps et à commencer la journée plus sereinement.",
    auteur: "selima"
  },

 {
    titre: "Réduire le stress en 5 minutes",
    categorie: "Bien-être",
    texte: "Fermer les yeux et respirez profondément : inspirer par le nez pendant 4 secondes, bloquer votre souffle 4 secondes, puis expirer lentement par la bouche pendant 6 secondes. Répéter ce cycle quatre fois pour calmer votre esprit.",
    auteur: "selima"
  },

  {
    titre: "Faire des économies au quotidien",
    categorie: "Bons plans",
    texte: "Comparer les prix de plusieurs magasins avant d'acheter et profiter des promotions sur les produits que vous utilisez régulièrement. Penser aussi à préparer une liste de courses pour éviter les achats impulsifs.",
    auteur: "selima"
  },

  {
    titre: "Organiser ses révisions efficacement",
    categorie: "Méthodes de travail",
    texte: "Diviser vos séances de travail en blocs de 45 minutes suivis d'une pause de 10 minutes. Rédiger des fiches synthétiques pour les formules clés et refaites les exercices sans regarder la correction afin de mieux mémoriser.",
    auteur: "Amna"  
  },

  {
    titre: "Adopter de bonnes habitudes écologiques",
    categorie: "Vie pratique",
    texte: "Utiliser une gourde réutilisable et privilégier les sacs en tissu pour réduire les déchets au quotidien. De petits gestes simples peuvent contribuer à protéger l'environnement et à économiser de l'argent.",
    auteur: "selima"
  },

  {
    titre: "Le distributeur du deuxième",
    categorie: "Vie pratique",
    texte: "Il rend la monnaie. Celui du rez-de-chaussée, non. L'information vaut son pesant de pièces jaunes.",
    auteur: "L'équipe pédagogique"
  },

    {
    titre: "Arriver avant 8h30",
    categorie: "Transport",
    texte: "Entre 8h30 et 9h, le trajet double de durée. Partir vingt minutes plus tôt vous en fait gagner quarante.",
    auteur: "L'équipe pédagogique"
  },
 
  {
    titre: "Ne pas réviser à la dernière minute",
    categorie: "Méthodes de travail",
    texte: "Relis tes cours régulièrement et fais des fiches après chaque chapitre. Même  30 minutes de révision par jour peuvent t'éviter de devoir tout apprendre à la veille des examens.",
    auteur: "Neziha"
  },

  {
    titre: "N'hésite pas à demander de l'aide",
    categorie: "Vie étudiante",
    texte: "Si tu ne comprends pas un cours, pose tes questions aux professeurs ou travaille avec des camarades. Mieux vaut demander de l'aide dès le début que laisser les diffucltés s'accumuler.",
    auteur: "Neziha"
  },

  {
    titre: "Organise ton temps dès le début du semestre",
    categorie: "Organisation",
    texte: "Note les dates des examens, les devoirs et les échéances importantes dans un agenda. Planifie tes révisions à l’avance pour éviter le stress de dernière minute.",
    auteur: "Neziha"
  },

  {
    titre: "Travailler dans la bibliothèque",
    categorie: "Études",
    texte: "Parfaite le matin pour avancer sur ses dossiers. À privilégier si vous cherchez une prise électrique et le calme absolu.",
    auteur: "Neziha"
  },

  {
    titre: "Le premier rang n'est pas un piège",
    categorie: "Études",
    texte: "On y comprend mieux, on y pose plus de questions, et on y sort avec moins de choses à revoir le soir.",
    auteur: "L'équipe pédagogique"
  },

  {
    titre: "Bien organiser sa journée",
    categorie: "Vie pratique",
    texte: "Planifie tes tâches importantes à l’avance et garde un peu de temps pour te reposer.",
    auteur: "Cyrine"
  },

  {
    titre: "Profiter des bonnes affaires",
    categorie: "Bons plans",
    texte: "Compare les prix avant d’acheter et profite des promotions pour faire des économies.",
    auteur: "Cyrine"
  },

  {
    titre: "Une méthode pour bien réviser",
    categorie: "Études",
    texte: "Travaille dans un endroit calme et fais des pauses régulières pour rester concentré.",
    auteur: "Cyrine"
  },

  {
    titre: "Évitez de parler en classe",
    categorie: "Vie étudiante",
    texte: "Discuter pendant le cours donne tout de suite une mauvaise impression aux profs. Gardez vos histoires pour la pause, ça vous évitera d'être repérés dès le début.",
    auteur: "cyrine"
  }, 

  {
    titre: "Manger sans se ruiner",
    categorie: "Bons plans",
    texte: "Les sandwicheries de la rue derrière sont deux fois moins chères qu'en face du campus, à cinq minutes à pied.",
    auteur: "L'équipe pédagogique"
  },

  { 
    titre: "Organisation",
    categorie: "Vie pratique",
    texte: "Etre à jour et organisez vos cours.",
    auteur: "Khadija"
  },
    
  {
    titre: "Évènement",
    categorie: "Bons plans",
    texte: "Participez aux plusieurs évènements que les clubs Dauphine organisent",
    auteur: "Khadija"
  },
    
  { 
    titre: "Covoiturage",
    categorie: "Transport",
    texte: "Créez un groupe de covoiturage avec vos collègues",
    auteur: "Khadija"
  },

  { 
    titre: "Créez vos propres projets",
    categorie: "Vie pratique",
    texte: "Créez des projets personnels pour vous familiariser de la vie professionnelle.",
    auteur: "Khadija"
  },

  {
    titre: "Poser sa question tout de suite",
    categorie: "Études",
    texte: "Une incompréhension non traitée en cours devient une heure de travail le soir. Le calcul est vite fait.",
    auteur: "L'équipe pédagogique"
  },

  // ===== AJOUTEZ VOS FICHES CI-DESSOUS =====

  {
    itre: "Courir au Belvédère tôt",
    categorie: "Sport & Plein air",
    texte: "Allez-y avant 9h du matin : l'air est frais et les allées sont calmes. L'après-midi, il y a beaucoup trop de monde pour faire son footing tranquille.",
    auteur: "amna"
  },

  {
    titre: "Ne paniquez pas",
    categorie: "Côté psychologique",
    texte: "C'est normal de ne pas tout comprendre à la fois. Ayez confiance en vous même!",
    auteur: "Khadija"
  },

 {
    titre: "Etre à jour",
    categorie: "Côté académique",
    texte: "Il faut être à jour pour bien réussir les devoirs. Il faut éviter d'être débordé",
    auteur: "Selima"
  },

  {
    titre: "Rejoindre un club",
    categorie: "Vie associative",
    texte: "C'est le meilleur moyen de rencontrer du monde et de bien s'intégrer. En plus, on participe à plein de projets et d'événements super intéressants.",
    auteur: "Neziha"
  },

  {
    titre: "Mieux memoriser ses cours" ,
    categorie:"Etudes",
    texte:"Utilisez des fiches de révision, des exemples concrets et des exercices pour mieux retenir les informations.",
    auteur: "cyrine"
  },


  // ===== FIN DE VOS FICHES =====

];

