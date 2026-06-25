/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Game } from '../types';

export interface PartyGameDetail extends Game {
  rules: string;
  gameplayType: 'card-choice' | 'sensor-action' | 'role-secret' | 'word-creative' | 'quiz-general';
  presets?: any;
}

export const PARTY_GAMES_LIST: PartyGameDetail[] = [
  // ==========================================
  // 1. JEUX DE DISCUSSION, GAGES & RÉVÉLATIONS
  // ==========================================
  {
    id: 'action-verite',
    title: 'Action ou Vérité',
    category: 'Discussion & Gages',
    logo: '🔥',
    description: 'Le classique ultime pour briser la glace avec des questions Soft, Hot ou Hard.',
    isPlayable: true,
    hearts: 94,
    gameplayType: 'card-choice',
    rules: 'À son tour, choisissez "Action" ou "Vérité". Si vous refusez de répondre ou d\'exécuter l\'action, subissez un gage de pénalité !',
    presets: {
      verities: [
        "Quel est ton plus grand secret inavouable ?",
        "Pour quelle personne ici as-tu un faible secret ?",
        "Quelle est la pire bêtise que tu aies faite en cachette ?",
        "As-tu déjà menti pour éviter une sortie entre amis ?",
        "Quel est ton pire souvenir de rendez-vous amoureux ?"
      ],
      actions: [
        "Fais une imitation hilarante d'une personne dans cette pièce.",
        "Raconte une blague très drôle sans sourire une seule fois.",
        "Fais 15 pompes ou 20 squats tout de suite !",
        "Laisse un joueur envoyer un message farfelu au contact de son choix sur ton téléphone.",
        "Chante le refrain de ta chanson préférée à haute voix."
      ]
    }
  },
  {
    id: 'je-nai-jamais',
    title: "Je n'ai jamais...",
    category: 'Discussion & Gages',
    logo: '🤭',
    description: 'Révélez vos secrets inavouables et découvrez ceux de vos proches.',
    isPlayable: true,
    hearts: 89,
    gameplayType: 'card-choice',
    rules: "L'application affiche une affirmation. Ceux qui l'ont déjà fait perdent un point de vie (ou prennent une gorgée) !",
    presets: [
      "Je n'ai jamais fouillé dans le téléphone de quelqu'un d'autre.",
      "Je n'ai jamais menti pour obtenir un travail ou un avantage.",
      "Je n'ai jamais envoyé de message à la mauvaise personne par erreur.",
      "Je n'ai jamais eu un coup de foudre dans les transports en commun.",
      "Je n'ai jamais volé un petit objet dans un hôtel.",
      "Je n'ai jamais fait semblant d'être malade pour rater les cours ou le travail."
    ]
  },
  {
    id: 'tu-preferes',
    title: 'Tu préfères ?',
    category: 'Discussion & Gages',
    logo: '🤷',
    description: 'Faites face à des dilemmes insolubles et comparez vos votes en temps réel.',
    isPlayable: true,
    hearts: 82,
    gameplayType: 'card-choice',
    rules: "Sélectionnez secrètement l'Option A ou B, puis découvrez les pourcentages de votes de la communauté !",
    presets: [
      { a: "Avoir la capacité de voler à 10km/h", b: "Te téléporter mais uniquement dans des toilettes publiques" },
      { a: "Savoir quand tu vas mourir", b: "Savoir comment tu vas mourir" },
      { a: "Ne plus jamais pouvoir utiliser internet", b: "Ne plus jamais pouvoir voyager à l'étranger" },
      { a: "Manger uniquement des pizzas pour le restant de tes jours", b: "Ne plus jamais manger de fromage" },
      { a: "Être capable de lire dans les pensées", b: "Être capable de devenir invisible" }
    ]
  },
  {
    id: 'qui-pourrait',
    title: 'Qui pourrait ?',
    category: 'Discussion & Gages',
    logo: '👉',
    description: 'Découvrez ce que vos amis pensent vraiment de vous dans ce vote frénétique.',
    isPlayable: true,
    hearts: 76,
    gameplayType: 'card-choice',
    rules: "Une phrase s'affiche. Un compte à rebours se lance. Désignez tous en même temps celui qui correspond le mieux !",
    presets: [
      "Qui pourrait oublier l'anniversaire de sa propre mère ?",
      "Qui pourrait survivre le plus longtemps sur une île déserte ?",
      "Qui pourrait devenir accidentellement millionnaire ?",
      "Qui pourrait dépenser tout son salaire en gadgets inutiles ?",
      "Qui pourrait se perdre dans sa propre ville ?"
    ]
  },
  {
    id: 'tribunal-amis',
    title: 'Le Tribunal des Amis',
    category: 'Discussion & Gages',
    logo: '⚖️',
    description: 'Installez un procès humoristique entre potes et rendez votre verdict.',
    isPlayable: true,
    hearts: 71,
    gameplayType: 'card-choice',
    rules: "Désignez un Accusé et lisez le Chef d'accusation. L'accusé plaide sa cause, puis votez Coupable ou Innocent !",
    presets: [
      "est accusé d'être un conducteur extrêmement terrifiant.",
      "est accusé de répondre aux messages avec 3 jours de retard.",
      "est accusé de manger les frites des autres dans l'assiette.",
      "est accusé de passer trop de temps devant les jeux vidéo ou son écran.",
      "est accusé d'être le râleur officiel du groupe."
    ]
  },
  {
    id: 'paranoia',
    title: 'Paranoïa',
    category: 'Discussion & Gages',
    logo: '🤫',
    description: 'Un jeu de suspicion. Votre secret sera-t-il révélé par le lancer de pièce ?',
    isPlayable: true,
    hearts: 68,
    gameplayType: 'card-choice',
    rules: "Un joueur lit une question secrète et désigne quelqu'un à voix haute. On lance une pièce : si c'est Pile, la question est révélée !",
    presets: [
      "Qui est la personne la plus susceptible dans cette pièce ?",
      "Qui a le pire goût vestimentaire selon toi ?",
      "Qui survivrait le moins bien à une invasion de zombies ?",
      "Qui a le plus grand cœur de tout le groupe ?",
      "Avec qui aimerais-tu le plus partir en vacances secrètement ?"
    ]
  },
  {
    id: 'capsule-temporelle',
    title: 'La Capsule Temporelle',
    category: 'Discussion & Gages',
    logo: '⏳',
    description: 'Écrivez des prédictions anonymes qui seront verrouillées et lues à la fin.',
    isPlayable: true,
    hearts: 65,
    gameplayType: 'word-creative',
    rules: "Écrivez une prédiction anonyme sur le futur de l'un des joueurs. Elles seront révélées en fin de partie !",
    presets: [
      "Je prédis que... va acheter un objet totalement stupide cette semaine.",
      "Je prédis que... va bientôt se marier ou adopter un chaton.",
      "Je prédis que... va oublier ses clés d'ici peu."
    ]
  },
  {
    id: 'vrai-faux-personnel',
    title: 'Vrai ou Faux Personnel',
    category: 'Discussion & Gages',
    logo: '🎭',
    description: 'Détectez les mensonges et les anecdotes de vos amis.',
    isPlayable: true,
    hearts: 64,
    gameplayType: 'card-choice',
    rules: "L'application dit secrètement au conteur de dire la VÉRITÉ ou d'inventer un MENSONGE. Les autres votent ensuite !",
    presets: ["Racontez votre plus grand choc d'enfance.", "Racontez une bêtise d'école.", "Parlez d'une rencontre bizarre."]
  },
  {
    id: 'choix-chaud',
    title: 'Le Choix Chaud (Hot Take)',
    category: 'Discussion & Gages',
    logo: '🌶️',
    description: 'Déclenchez des débats enflammés sur des opinions très controversées.',
    isPlayable: true,
    hearts: 67,
    gameplayType: 'card-choice',
    rules: "Lisez l'opinion à voix haute. Votez D'accord ou Pas d'accord, puis lancez un débat chronométré de 2 minutes !",
    presets: [
      "Le chocolat blanc n'est absolument pas du vrai chocolat.",
      "L'ananas sur la pizza est un chef-d'œuvre gastronomique.",
      "Les chats sont largement plus intelligents que les chiens.",
      "Il vaut mieux avoir trop chaud que trop froid.",
      "Les films sont meilleurs que les livres dont ils s'inspirent."
    ]
  },
  {
    id: 'avis-public',
    title: "L'Avis du Public",
    category: 'Discussion & Gages',
    logo: '🗣️',
    description: 'Posez des dilemmes réels de votre vie et obtenez des conseils anonymes.',
    isPlayable: true,
    hearts: 70,
    gameplayType: 'word-creative',
    rules: "Saisissez un problème ou dilemme réel. Les autres répondent de façon anonyme. Lisez et attribuez le prix du meilleur conseil !",
    presets: ["Comment dire à mon ami qu'il parle trop fort ?", "Quel cadeau offrir pour une crémaillère ?", "Comment rester éveillé en cours ?"]
  },
  {
    id: 'detecteur-mensonges',
    title: 'Le Détecteur de Mensonges',
    category: 'Discussion & Gages',
    logo: '🚨',
    description: 'Un interrogatoire intense. Posez votre doigt sur le scanner biométrique.',
    isPlayable: true,
    hearts: 91,
    gameplayType: 'sensor-action',
    rules: "Posez votre doigt sur l'écran tactile. Répondez oralement à une question intime, puis laissez le scan déclarer si vous mentez !",
    presets: [
      "As-tu déjà triché à un jeu ce soir ?",
      "Est-ce que tu penses être le plus intelligent de cette pièce ?",
      "As-tu déjà caché un secret grave à ton meilleur ami ?",
      "Aimerais-je changer de travail tout de suite ?"
    ]
  },
  {
    id: 'iceberg',
    title: "L'Iceberg (氷山)",
    category: 'Discussion & Gages',
    logo: '🏔️',
    description: 'Brisez la glace de manière progressive, de la surface aux abysses profonds.',
    isPlayable: true,
    hearts: 80,
    gameplayType: 'card-choice',
    rules: "Parcourez les 3 niveaux (La Surface, Entre deux eaux, Les Abysses) avec des questions de plus en plus psychologiques !",
    presets: {
      surface: ["Quel est ton plat préféré de tous les temps ?", "Quel est ton loisir favori du dimanche ?"],
      milieu: ["Si tu pouvais changer une décision passée, laquelle serait-elle ?", "Quelle qualité admires-tu le plus chez les autres ?"],
      abysses: ["Quelle est ta plus grande peur existentielle ?", "Quelle vérité difficile as-tu fini par accepter sur toi-même ?"]
    }
  },

  // ==========================================
  // 2. JEUX DE PSYCHOLOGIE, DÉDUCTION & RÔLES CACHÉS
  // ==========================================
  {
    id: 'voisins-table',
    title: 'Voisins de Table',
    category: 'Psychologie & Rôles',
    logo: '🍽️',
    description: 'Adoptez un comportement secret loufoque infiltré pendant la partie.',
    isPlayable: true,
    hearts: 74,
    gameplayType: 'role-secret',
    rules: "Chacun reçoit une mission comportementale à exécuter discrètement. À la fin du chrono, devinez les rôles des autres !",
    presets: [
      "Tu dois placer le mot 'Girafe' de façon naturelle toutes les 2 minutes.",
      "Tu dois gratter ton oreille droite dès que quelqu'un rit.",
      "Tu dois poser une question à chaque fois que tu prends la parole.",
      "Tu dois acquiescer vigoureusement avec la tête à tout ce qu'on te dit.",
      "Tu devez parler très lentement pendant toute la partie."
    ]
  },
  {
    id: 'conseil-discipline',
    title: 'Le Conseil de Discipline',
    category: 'Psychologie & Rôles',
    logo: '🧑‍⚖️',
    description: 'Notez vos amis sur des critères insolites en toute honnêteté.',
    isPlayable: true,
    hearts: 72,
    gameplayType: 'card-choice',
    rules: "Un joueur passe au centre. Choisissez une matière (ex: La ponctualité). Les autres attribuent une note de 1 à 10 et justifient !",
    presets: [
      "La ponctualité légendaire",
      "Le niveau de mauvaise foi en cas de défaite",
      "Le talent pour cuisiner ou commander de bons plats",
      "Le style vestimentaire au réveil",
      "La capacité à garder des secrets confidentiels"
    ]
  },
  {
    id: 'spin-bottle',
    title: 'Spin the Bottle (La Bouteille)',
    category: 'Psychologie & Rôles',
    logo: '🍾',
    description: 'Le jeu traditionnel version mobile avec rotation de bouteille physique.',
    isPlayable: true,
    hearts: 85,
    gameplayType: 'sensor-action',
    rules: "Glissez votre doigt pour faire tourner la bouteille 3D. Elle désigne deux joueurs pour réaliser un défi commun !",
    presets: [
      "Faire un câlin chaleureux.",
      "Se raconter un secret amusant à l'oreille.",
      "Échanger de place ou de chaise pour la suite du jeu.",
      "Faire un concours de grimaces silencieux."
    ]
  },
  {
    id: 'undercover',
    title: 'Undercover / L\'Intrus',
    category: 'Psychologie & Rôles',
    logo: '🕵️',
    description: 'Découvrez qui possède le mot intrus légèrement décalé.',
    isPlayable: true,
    hearts: 92,
    gameplayType: 'role-secret',
    rules: "Les Citoyens reçoivent un mot (ex: Cacao), l'Infiltré un mot proche (ex: Chocolat). Donnez un indice à tour de rôle !",
    presets: [
      { normal: "Cacao", infiltré: "Chocolat" },
      { normal: "Lit", infiltré: "Canapé" },
      { normal: "Avion", infiltré: "Hélicoptère" },
      { normal: "Chien", infiltré: "Loup" },
      { normal: "Téléphone", infiltré: "Ordinateur" }
    ]
  },
  {
    id: 'spyfall',
    title: 'Spyfall (L\'Espion)',
    category: 'Psychologie & Rôles',
    logo: '🕶️',
    description: 'Posez des questions subtiles pour démasquer l\'espion parmi vous.',
    isPlayable: true,
    hearts: 86,
    gameplayType: 'role-secret',
    rules: "Tout le monde connaît le Lieu Secret sauf l'Espion. Posez-vous des questions pour l'identifier, sans révéler le lieu !",
    presets: {
      lieux: ["Une Station Orbitale", "Un Restaurant Chic", "Un Sous-Marin Nucléaire", "La Plage de Copacabana", "Un Château Médiéval", "Une Université de Magie"]
    }
  },
  {
    id: 'loup-garou',
    title: 'Loup-Garou Simplifié',
    category: 'Psychologie & Rôles',
    logo: '🐺',
    description: 'Le célèbre jeu de bluff et d\'élimination optimisé sans meneur.',
    isPlayable: true,
    hearts: 95,
    gameplayType: 'role-secret',
    rules: "L'application distribue les rôles de Loup-Garou ou de Villageois. Votez pendant la nuit puis débattez le jour !",
    presets: ["Loup-Garou 🐺", "Villageois 🧑‍🌾", "Voyante 🔮", "Sorcière 🧪"]
  },
  {
    id: 'mafia',
    title: 'Mafia',
    category: 'Psychologie & Rôles',
    logo: '💼',
    description: 'Un thriller psychologique d\'enquête de corruption.',
    isPlayable: true,
    hearts: 79,
    gameplayType: 'role-secret',
    rules: "Semblable au Loup-Garou avec des rôles modernes : Mafieux, Détective (inspecte) et Médecin (protège).",
    presets: ["Mafieux 🕵️‍♂️", "Détective 🔍", "Médecin 🩺", "Civil 🧑"]
  },
  {
    id: 'dictateur',
    title: 'Le Dictateur',
    category: 'Psychologie & Rôles',
    logo: '👑',
    description: 'Survivez sous un régime tyrannique aux lois absurdes imposées.',
    isPlayable: true,
    hearts: 73,
    gameplayType: 'role-secret',
    rules: "Un joueur est le Dictateur et choisit une loi absurde. Il retire une vie à quiconque enfreint la règle en direct !",
    presets: [
      "Il est interdit de prononcer le pronom 'Je' ou 'Moi'.",
      "Il est obligatoire de lever la main gauche avant de parler.",
      "Chaque prise de parole doit commencer par un compliment au Dictateur."
    ]
  },
  {
    id: 'secret-hitler',
    title: 'Client Mystère / Secret H',
    category: 'Psychologie & Rôles',
    logo: '🎖️',
    description: 'Un jeu politique de confiance, de trahison et de décrets secrets.',
    isPlayable: true,
    hearts: 84,
    gameplayType: 'role-secret',
    rules: "Deux factions luttent. Votez pour élire un Président et un Chancelier pour faire passer des décrets Libéraux ou Autoritaire !",
    presets: ["Libéral 🕊️", "Infiltré 🐍", "Chef Infiltré 👑"]
  },
  {
    id: 'resistance',
    title: 'The Resistance',
    category: 'Psychologie & Rôles',
    logo: '✊',
    description: 'Menez des missions sans vous faire saboter par les agents secrets.',
    isPlayable: true,
    hearts: 78,
    gameplayType: 'role-secret',
    rules: "Envoyez des équipes en mission. Votez secrètement Succès ou Échec. Un seul vote Échec fait saboter la mission !",
    presets: ["Rebelle ✊", "Espion Saboteur 🕵️"]
  },
  {
    id: 'avalon',
    title: 'Avalon',
    category: 'Psychologie & Rôles',
    logo: '⚔️',
    description: 'Version mythologique de The Resistance avec pouvoirs secrets d\'information.',
    isPlayable: true,
    hearts: 83,
    gameplayType: 'role-secret',
    rules: "Merlin connaît l'identité des traîtres mais doit guider sans se faire assassiner en fin de partie !",
    presets: ["Merlin (Gentil) 🔮", "Loyal de Pendragon 🛡️", "Minion de Mordred (Traître) 👿", "Assassin (Traître) 🗡️"]
  },
  {
    id: 'deux-doigts',
    title: 'Deux Doigts',
    category: 'Psychologie & Rôles',
    logo: '✌️',
    description: 'Un jeu de bluff tactile basé sur la lecture de pensée.',
    isPlayable: true,
    hearts: 81,
    gameplayType: 'sensor-action',
    rules: "Posez vos doigts sur l'écran. Le joueur actif annonce un chiffre. Décidez de laisser ou retirer vos doigts au signal !",
    presets: ["Deviner le nombre de doigts restants sur la dalle !"]
  },
  {
    id: 'imposteur-art',
    title: "L'Imposteur de l'Art",
    category: 'Psychologie & Rôles',
    logo: '🎨',
    description: 'Dessinez ensemble un trait sans que l\'imposteur ne comprenne le mot secret.',
    isPlayable: true,
    hearts: 77,
    gameplayType: 'word-creative',
    rules: "Dessinez chacun un seul trait sur le canevas de dessin pour former le mot secret. L'imposteur doit faire semblant d'aider !",
    presets: ["Un Chien", "Une Tour Eiffel", "Un Gâteau d'Anniversaire", "Un Vélo", "Une Voiture", "Un Château Fort"]
  },
  {
    id: 'code-secret',
    title: 'Le Code Secret',
    category: 'Psychologie & Rôles',
    logo: '🕵️‍♂️',
    description: 'Associez des mots de la grille par des concepts logiques astucieux.',
    isPlayable: true,
    hearts: 88,
    gameplayType: 'role-secret',
    rules: "Donnez des indices sous forme d'un mot et d'un chiffre pour faire deviner votre groupe de mots secrets, sans toucher l'assassin !",
    presets: {
      mots: ["Bateau", "Pomme", "Miel", "Feu", "Glace", "Paris", "Chat", "Docteur", "Roue", "Avion", "Ombre", "Lune"]
    }
  },
  {
    id: 'faux-profil',
    title: 'Faux Profil',
    category: 'Psychologie & Rôles',
    logo: '🎭',
    description: 'Incarnez une célébrité et démasquez le profil légèrement modifié.',
    isPlayable: true,
    hearts: 75,
    gameplayType: 'role-secret',
    rules: "Tout le monde reçoit un profil de célébrité sauf l'intrus qui en a un autre. Discutez en l'incarnant puis votez !",
    presets: [
      { normal: "Steve Jobs 📱", intrus: "Elon Musk 🚀" },
      { normal: "Marie Curie 🧪", intrus: "Albert Einstein 🌌" },
      { normal: "Harry Potter ⚡", intrus: "Luke Skywalker ⚔️" }
    ]
  },
  {
    id: 'interrogatoire',
    title: "L'Interrogatoire",
    category: 'Psychologie & Rôles',
    logo: '🔦',
    description: 'Créez un alibi solide et résistez à la confrontation.',
    isPlayable: true,
    hearts: 80,
    gameplayType: 'role-secret',
    rules: "Deux complices créent un alibi. Ils sont interrogés séparément par le groupe. Leurs versions concorderont-elles ?",
    presets: [
      "Où étiez-vous hier soir à 21h ?",
      "Qui a payé l'addition et par quel moyen ?",
      "Quel temps faisait-il et comment étiez-vous habillés ?"
    ]
  },
  {
    id: 'saboteur',
    title: 'Saboteur / Coups de Poignard',
    category: 'Psychologie & Rôles',
    logo: '⛏️',
    description: 'Creusez des galeries vers le trésor ou sabotez les tunnels.',
    isPlayable: true,
    hearts: 83,
    gameplayType: 'role-secret',
    rules: "Posez des cartes chemin pour relier le départ au trésor d'or. Le saboteur secret tente de vous bloquer discrètement !",
    presets: ["Mineur Loyal ⛏️", "Saboteur Caché 🧨"]
  },
  {
    id: 'cameleon',
    title: 'Le Caméléon',
    category: 'Psychologie & Rôles',
    logo: '🦎',
    description: 'Fondez-vous dans le décor sans connaître le mot secret.',
    isPlayable: true,
    hearts: 85,
    gameplayType: 'role-secret',
    rules: "Une liste de mots s'affiche. Tout le monde a le mot secret sauf le Caméléon. Dites un mot connexe, le Caméléon improvise !",
    presets: {
      theme: "Animaux",
      mots: ["Lion", "Tigre", "Ours", "Aigle", "Dauphin", "Chien", "Chat", "Girafe", "Singe", "Requin"]
    }
  },

  // ==========================================
  // 3. JEUX DE MOTS, LANGAGE & CRÉATIVITÉ
  // ==========================================
  {
    id: 'petit-bac',
    title: 'Le Petit Bac',
    category: 'Mots & Créativité',
    logo: '✏️',
    description: 'Remplissez les catégories thématiques avec la lettre imposée.',
    isPlayable: true,
    hearts: 90,
    gameplayType: 'word-creative',
    rules: "Remplissez le plus vite possible les catégories (Pays, Métier, Animal...) commençant par la lettre sélectionnée !",
    presets: {
      categories: ["Pays/Ville", "Métier", "Animal", "Fruit/Légume", "Prénom"],
      lettres: ["A", "B", "C", "D", "E", "F", "L", "M", "P", "R", "S", "T"]
    }
  },
  {
    id: 'jus-de-crane',
    title: 'Jus de Crâne (Brainstorm)',
    category: 'Mots & Créativité',
    logo: '🧠',
    description: 'Une course de mots à la chaîne sans bégayer ni répéter.',
    isPlayable: true,
    hearts: 79,
    gameplayType: 'word-creative',
    rules: "Un thème s'affiche. Citez un exemple en 5 secondes et passez au joueur suivant. Le temps diminue à chaque tour !",
    presets: ["Marques de voitures", "Éléments chimiques", "Pays d'Europe", "Jeux vidéo célèbres", "Objets de cuisine"]
  },
  {
    id: 'cadavre-exquis',
    title: 'Cadavre Exquis',
    category: 'Mots & Créativité',
    logo: '📝',
    description: 'Écriture collaborative loufoque sans voir ce que les autres écrivent.',
    isPlayable: true,
    hearts: 73,
    gameplayType: 'word-creative',
    rules: "Écrivez un sujet, l'app le masque et montre le dernier mot. Le suivant écrit un verbe, puis un complément. Lisez la phrase finale !",
    presets: ["Le chat - mange - un ballon de basket", "Un astronaute - dessine - un camembert géant"]
  },
  {
    id: 'mot-interdit',
    title: 'Le Mot Interdit (Taboo)',
    category: 'Mots & Créativité',
    logo: '🚫',
    description: 'Faites deviner des mots mystères sans prononcer les mots interdits.',
    isPlayable: true,
    hearts: 87,
    gameplayType: 'word-creative',
    rules: "Décrivez le mot principal sans utiliser les 5 mots tabous listés à l'écran !",
    presets: [
      { mot: "Soleil", tabous: ["Ciel", "Jaune", "Chaud", "Jour", "Lumière"] },
      { mot: "Chocolat", tabous: ["Noir", "Sucre", "Cacao", "Gâteau", "Lait"] },
      { mot: "Cinéma", tabous: ["Film", "Écran", "Popcorn", "Salle", "Acteur"] }
    ]
  },
  {
    id: 'suite-logique',
    title: 'La Suite Logique',
    category: 'Mots & Créativité',
    logo: '🔗',
    description: 'Association d\'idées et de mots instantanée.',
    isPlayable: true,
    hearts: 71,
    gameplayType: 'word-creative',
    rules: "Donnez un mot associé au précédent en moins de 3 secondes. Si le groupe rejette le lien, vous perdez !",
    presets: ["Feu -> Eau -> Mer -> Plage -> Soleil -> Vacances"]
  },
  {
    id: 'shiritori',
    title: 'Shiritori (Le Mot de la Fin)',
    category: 'Mots & Créativité',
    logo: '🎴',
    description: 'Le célèbre jeu traditionnel japonais d\'enchaînement de syllabes.',
    isPlayable: true,
    hearts: 75,
    gameplayType: 'word-creative',
    rules: "Le mot proposé doit commencer par les 2 dernières lettres du mot précédent (ex: Repas → Aspirateur → Europe) !",
    presets: ["Repas", "Aspirateur", "Europe", "Pêche", "Cheval"]
  },
  {
    id: 'histoire-sans-fin',
    title: "L'Histoire Sans Fin",
    category: 'Mots & Créativité',
    logo: '📖',
    description: 'Co-écrivez un roman loufoque mot par mot à plusieurs.',
    isPlayable: true,
    hearts: 69,
    gameplayType: 'word-creative',
    rules: "À tour de rôle, chaque joueur ajoute strictement 3 mots pour continuer l'histoire générale !",
    presets: ["Il était une fois...", "un grand lapin vert...", "qui voulait manger..."]
  },
  {
    id: 'rime-rythme',
    title: 'Rime en Rythme',
    category: 'Mots & Créativité',
    logo: '🎵',
    description: 'Rappez sous pression en suivant le beat musical de l\'app.',
    isPlayable: true,
    hearts: 78,
    gameplayType: 'word-creative',
    rules: "Trouvez un mot rimant avec la syllabe cible à chaque coup de métronome !",
    presets: ["Son en -ON (Maison, Ballon...)", "Son en -AGE (Plage, Nuage...)", "Son en -IQUE (Musique, Magique...)"]
  },
  {
    id: 'mot-plus-long',
    title: 'Le Mot le Plus Long',
    category: 'Mots & Créativité',
    logo: '🔠',
    description: 'Trouvez le mot le plus long à partir d\'un tirage de lettres.',
    isPlayable: true,
    hearts: 83,
    gameplayType: 'word-creative',
    rules: "Composez le mot le plus long possible avec les 9 lettres mélangées en 30 secondes !",
    presets: [
      { lettres: "A E R T N S I O L", solution: "RELAITIONS" },
      { lettres: "E C R T U A B O M", solution: "COURBATES" }
    ]
  },
  {
    id: 'acrostiche-express',
    title: 'Acrostiche Express',
    category: 'Mots & Créativité',
    logo: '✍️',
    description: 'Poésie instantanée contrainte par les initiales imposées.',
    isPlayable: true,
    hearts: 66,
    gameplayType: 'word-creative',
    rules: "Écrivez une phrase drôle dont les lettres initiales de chaque mot forment le mot-clé !",
    presets: ["V I E -> Venez Ici Enfants", "J E U -> Jouer Est Utile"]
  },
  {
    id: 'definition-absurde',
    title: 'Définition Absurde (Le Dico)',
    category: 'Mots & Créativité',
    logo: '📖',
    description: 'Faites passer votre fausse définition loufoque pour une vérité scientifique.',
    isPlayable: true,
    hearts: 81,
    gameplayType: 'word-creative',
    rules: "Inventez une définition à un mot dictionnaire totalement inconnu. Obtenez les votes des autres !",
    presets: [
      { mot: "Un Xylocope", vraie: "Une grosse abeille charpentière noire et violette." },
      { mot: "Un Cacatois", vraie: "Une petite voile carrée tout en haut du mât d'un navire." }
    ]
  },
  {
    id: 'telephone-pleureur',
    title: 'Téléphone Pleureur Textuel',
    category: 'Mots & Créativité',
    logo: '☎️',
    description: 'Déformation textuelle en chaîne et rigolade assurée.',
    isPlayable: true,
    hearts: 74,
    gameplayType: 'word-creative',
    rules: "Le premier écrit une phrase complexe, le suivant la résume, le suivant la réinterprète. Comparez le début et la fin !",
    presets: ["Un éléphant rose mangeait du sorbet à la fraise sur un vélo de course."]
  },
  {
    id: 'anagramme-choc',
    title: 'Anagrammes de Choc',
    category: 'Mots & Créativité',
    logo: '🧩',
    description: 'Rapidité de décodage visuel d\'anagrammes brouillées.',
    isPlayable: true,
    hearts: 80,
    gameplayType: 'word-creative',
    rules: "Remettez les lettres du mot affiché dans l'ordre le plus vite possible !",
    presets: [
      { brouillé: "R A C N E E T", correct: "REANTER" },
      { brouillé: "E I M C E H", correct: "CHIMIE" }
    ]
  },
  {
    id: 'lipogramme',
    title: 'Le Lipogramme',
    category: 'Mots & Créativité',
    logo: '🔤',
    description: 'Parlez et répondez sans jamais employer une lettre bannie.',
    isPlayable: true,
    hearts: 76,
    gameplayType: 'word-creative',
    rules: "Répondez aux questions de l'application sans utiliser de mots contenant la lettre bannie (ex: 'E') !",
    presets: ["Bannir la lettre E", "Bannir la lettre A", "Bannir la lettre I"]
  },
  {
    id: 'synonymes-cascade',
    title: 'Synonymes en Cascade',
    category: 'Mots & Créativité',
    logo: '🌊',
    description: 'Trouvez un maximum de synonymes dans le temps imparti.',
    isPlayable: true,
    hearts: 72,
    gameplayType: 'word-creative',
    rules: "Listez le plus de mots équivalents pour le mot de départ afin d'accumuler les points !",
    presets: [
      { mot: "Grand", synonymes: ["immense", "géant", "vaste", "colossal", "majestueux"] },
      { mot: "Triste", synonymes: ["malheureux", "sombre", "mélancolique", "abattu", "chagriné"] }
    ]
  },

  // ==========================================
  // 4. JEUX D'ACTION, DE RAPIDITÉ & DE RÉFLEXES
  // ==========================================
  {
    id: 'clicker-battle',
    title: 'Tape l\'Écran (Clicker Battle)',
    category: 'Action & Réflexes',
    logo: '⚡',
    description: 'Duel frénétique et rapide de tapotements tactiles à deux.',
    isPlayable: true,
    hearts: 96,
    gameplayType: 'sensor-action',
    rules: "Divisez l'écran en deux zones. Cliquez le plus vite possible pendant 5 secondes pour repousser la ligne médiane !",
    presets: ["Tapotements de doigts frénétiques !"]
  },
  {
    id: 'chrono-pile',
    title: 'Le Chrono Pile',
    category: 'Action & Réflexes',
    logo: '⏱️',
    description: 'Maîtrisez votre horloge biologique interne à la milliseconde près.',
    isPlayable: true,
    hearts: 81,
    gameplayType: 'sensor-action',
    rules: "Pressez l'écran noir exactement au bout du temps demandé (ex: 7 secondes) sans regarder de montre !",
    presets: ["Arrêter le chrono pile à 7.000 secondes !"]
  },
  {
    id: 'bombe-retardement',
    title: 'Bombe à Retardement',
    category: 'Action & Réflexes',
    logo: '💣',
    description: 'Donnez une réponse et passez vite l\'appareil avant qu\'il n\'explose.',
    isPlayable: true,
    hearts: 89,
    gameplayType: 'sensor-action',
    rules: "Citez une réponse correspondant au thème puis passez le téléphone. Un minuteur aléatoire secret tourne !",
    presets: ["Thèmes de la bombe : Villes, Animaux, Plats, Marques..."]
  },
  {
    id: 'simon-sequence',
    title: 'Simon / Répète la Suite',
    category: 'Action & Réflexes',
    logo: '🚦',
    description: 'Testez votre mémoire visuelle et auditive instantanée.',
    isPlayable: true,
    hearts: 82,
    gameplayType: 'sensor-action',
    rules: "Observez la séquence lumineuse s'allonger, puis rejouez-la sans commettre d'erreur !",
    presets: ["Suite de couleurs et de bruits rétro"]
  },
  {
    id: 'ninja-soleil',
    title: 'Le Ninja',
    category: 'Action & Réflexes',
    logo: '🥷',
    description: 'Un "1, 2, 3 Soleil" mobile exploitant les gyroscopes de l\'appareil.',
    isPlayable: true,
    hearts: 74,
    gameplayType: 'sensor-action',
    rules: "Au signal 'STOP !', restez absolument immobile. Le détecteur d'accélération éliminera le moindre tremblement !",
    presets: ["Contrôle gyroscopique d'immobilité totale"]
  },
  {
    id: 'chasse-objets',
    title: 'Chasse aux Objets',
    category: 'Action & Réflexes',
    logo: '🔍',
    description: 'Dénichez des objets insolites dans votre environnement en 30 secondes.',
    isPlayable: true,
    hearts: 73,
    gameplayType: 'sensor-action',
    rules: "Ramenez au plus vite l'objet demandé (ex: un stylo bleu, un bouchon de bouteille) et prouvez-le !",
    presets: ["Un stylo bleu", "Une clé", "Un objet rouge", "Une chaussette noire", "Une pièce de monnaie"]
  },
  {
    id: 'signal-flash',
    title: 'Le Signal Flash',
    category: 'Action & Réflexes',
    logo: '⚡',
    description: 'Un duel de réflexes pur. Cliquez dès que l\'écran vire au vert.',
    isPlayable: true,
    hearts: 88,
    gameplayType: 'sensor-action',
    rules: "Attendez patiemment. Dès que l'écran clignote en vert vif, touchez-le ! Une tentative anticipée est pénalisée.",
    presets: ["Temps de réaction moyen : 200 ms"]
  },
  {
    id: 'doigts-agiles',
    title: 'Doigts Agiles (Twister de doigts)',
    category: 'Action & Réflexes',
    logo: '🖐️',
    description: 'Maintenez vos doigts sur des zones tactiles mobiles complexes.',
    isPlayable: true,
    hearts: 79,
    gameplayType: 'sensor-action',
    rules: "Placez vos doigts sur les cercles de couleurs demandés sans jamais relâcher vos appuis précédents !",
    presets: ["Twister de doigts tactiles multi-points"]
  },
  {
    id: 'secoue-moi',
    title: 'Secoue-Moi',
    category: 'Action & Réflexes',
    logo: '📳',
    description: 'Dépensez votre énergie physique en secouant le téléphone au maximum.',
    isPlayable: true,
    hearts: 85,
    gameplayType: 'sensor-action',
    rules: "Secouez énergiquement l'appareil ou tapotez l'écran pour remplir la jauge de puissance en 10 secondes !",
    presets: ["Mesure de l'accélération physique brute"]
  },
  {
    id: 'duel-regards',
    title: 'Le Duel de Regards',
    category: 'Action & Réflexes',
    logo: '👀',
    description: 'Fixez-vous sans rire ni cligner des yeux face à l\'application.',
    isPlayable: true,
    hearts: 82,
    gameplayType: 'sensor-action',
    rules: "Les deux joueurs se regardent dans les yeux. L'application émet des blagues drôles et des bruits loufoques !",
    presets: ["Blagues de papa, rire interdit"]
  },
  {
    id: 'tape-intrus',
    title: 'Tape l\'Intrus',
    category: 'Action & Réflexes',
    logo: '🎯',
    description: 'Attention visuelle sélective rapide et discrimination.',
    isPlayable: true,
    hearts: 77,
    gameplayType: 'sensor-action',
    rules: "Des formes défilent rapidement. Cliquez uniquement lors du passage de la forme intruse !",
    presets: ["Trouver l'intrus géométrique"]
  },
  {
    id: 'cri-synchro',
    title: 'Le Cri Synchro',
    category: 'Action & Réflexes',
    logo: '🗣️',
    description: 'Coordination collective millimétrée au millième de seconde.',
    isPlayable: true,
    hearts: 71,
    gameplayType: 'sensor-action',
    rules: "Appuyez sur votre bouton tactile exactement en même temps que vos coéquipiers !",
    presets: ["Mesure de la variance temporelle"]
  },
  {
    id: 'patate-chaude',
    title: 'La Patate Chaude Numérique',
    category: 'Action & Réflexes',
    logo: '🥔',
    description: 'Résolvez une équation ou un défi pour évacuer la menace.',
    isPlayable: true,
    hearts: 80,
    gameplayType: 'sensor-action',
    rules: "Résolvez l'énigme affichée pour envoyer la patate chaude sur le smartphone de votre ami !",
    presets: ["Équations de calcul mental ultra-rapides"]
  },
  {
    id: 'equilibriste',
    title: "L'Équilibriste",
    category: 'Action & Réflexes',
    logo: '⚖️',
    description: 'Maintenez la bille virtuelle au centre de la cible.',
    isPlayable: true,
    hearts: 83,
    gameplayType: 'sensor-action',
    rules: "Inclinez délicatement l'appareil pour lutter contre la gravité fictive et maintenir la bille au centre !",
    presets: ["Simulation physique gyroscope"]
  },
  {
    id: 'code-morse',
    title: 'Le Code Morse',
    category: 'Action & Réflexes',
    logo: '📡',
    description: 'Écoutez et décodez des motifs rythmiques de vibration.',
    isPlayable: true,
    hearts: 73,
    gameplayType: 'sensor-action',
    rules: "Émettez un mot en tapant un rythme. Les autres doivent décoder grâce aux vibrations reçues !",
    presets: ["Transmission de signaux rythmiques"]
  },

  // ==========================================
  // 5. JEUX DE QUIZ & CULTURE GÉNÉRALE
  // ==========================================
  {
    id: 'trivia-classic',
    title: 'Trivia Quiz Classique',
    category: 'Quizz & Culture',
    logo: '💡',
    description: 'Le quiz culturel ultime avec chronomètre et scores de rapidité.',
    isPlayable: true,
    hearts: 93,
    gameplayType: 'quiz-general',
    rules: "Répondez correctement aux QCM de culture générale. Plus vous répondez vite, plus vous accumulez de points !",
    presets: [
      { q: "Quel pays a remporté la Coupe du Monde de football en 2018 ?", o: ["France", "Brésil", "Allemagne", "Argentine"], a: "France" },
      { q: "Quelle est la capitale de l'Australie ?", o: ["Canberra", "Sydney", "Melbourne", "Brisbane"], a: "Canberra" },
      { q: "Quel est le plus grand océan de la planète ?", o: ["Océan Pacifique", "Océan Atlantique", "Océan Indien", "Océan Arctique"], a: "Océan Pacifique" }
    ]
  },
  {
    id: 'blind-test-text',
    title: 'Blind Test Textuel',
    category: 'Quizz & Culture',
    logo: '🎤',
    description: 'Reconnaissez des tubes musicaux célèbres à partir de leurs paroles.',
    isPlayable: true,
    hearts: 87,
    gameplayType: 'quiz-general',
    rules: "Lisez les paroles affichées à l'écran et saisissez le nom de l'artiste ou du titre mystère !",
    presets: [
      { q: "Je ne veux pas travailler, je ne veux pas déjeuner, je veux seulement oublier...", a: "Pink Martini" },
      { q: "Sous le sunlight des tropiques, l'amour se raconte en musique...", a: "Gilbert Montagné" },
      { q: "Ne me quitte pas, il faut oublier, tout peut s'oublier...", a: "Jacques Brel" }
    ]
  },
  {
    id: 'vrai-faux-general',
    title: 'Vrai ou Faux Général',
    category: 'Quizz & Culture',
    logo: '✅',
    description: 'Démêlez le vrai du faux sur des faits insolites par swipe.',
    isPlayable: true,
    hearts: 84,
    gameplayType: 'quiz-general',
    rules: "Glissez la carte vers la droite pour VRAI ou vers la gauche pour FAUX sur ces anecdotes étonnantes !",
    presets: [
      { q: "La muraille de Chine est visible à l'œil nu depuis la Lune.", a: false },
      { q: "Les bananes poussent sur des arbres géants.", a: false }, // It's a plant, not a tree
      { q: "Le cœur d'une crevette se situe dans sa tête.", a: true }
    ]
  }
];
