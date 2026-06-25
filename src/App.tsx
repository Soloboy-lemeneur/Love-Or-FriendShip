/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Game, UserProfile, ChatGroup, FeedbackReview, FriendSuggestion, ThemeType } from './types';
import RegistrationFlow from './components/RegistrationFlow';
import HomeDashboard from './components/HomeDashboard';
import ChatSection from './components/ChatSection';
import FriendsSection from './components/FriendsSection';
import AccountSection from './components/AccountSection';
import GamesCenter from './components/GamesCenter';
import AdminSection from './components/AdminSection';
import GagesModule from './components/GagesModule';
import ShowcaseWebsite from './components/ShowcaseWebsite';
import { PARTY_GAMES_LIST } from './data/partyGamesData';
import { Sparkles, Shield, User, MessageSquare, Gamepad2, Settings, Smartphone, Monitor, AlertTriangle, X, Heart, Bell } from 'lucide-react';

// Pre-designed games collection (totaling 10+ core entries and +90 simulated ones)
const INITIAL_GAMES: Game[] = [
  { id: 'love-friendship', title: 'Love Or Friendship', category: 'Social / Psychologique', logo: '💖', description: 'Le célèbre test relationnel ! Découvrez si vous êtes faits pour l\'Amour ou l\'Amitié suprême à travers un deck de dilemmes captivants.', isPlayable: true, hearts: 88 },
  { id: 'tic-tac-toe', title: 'Tic-Tac-Toe Arena', category: 'Action / Réflexion', logo: '⚔️', description: 'Le classique des grilles de 3x3 avec IA intelligente ou local multi.', isPlayable: true, hearts: 24 },
  { id: 'memory-match', title: 'Memory Match Master', category: 'Mental / Réflexion', logo: '🧠', description: 'Flip-cards pour tester et perfectionner votre mémoire avec paires d\'emojis.', isPlayable: true, hearts: 18 },
  { id: 'quiz-challenge', title: 'Quiz Challenge Trivia', category: 'Culture / Quizz', logo: '💡', description: 'Répondez au quizz gaming et culture générale. Quiz VS PC ou local.', isPlayable: true, hearts: 32 },
  { id: 'snake-survival', title: 'Snake Survival Classic', category: 'Arcade / Rétro', logo: '🐍', description: 'Faites grandir votre serpent de manière infinie avec commandes tactiles.', isPlayable: true, hearts: 45 },
  { id: 'chess-battle', title: 'Chess Clash Online', category: 'Stratégie', logo: '👑', description: 'Batailles d\'échecs multijoueurs épiques.', isPlayable: false, hearts: 56 },
  { id: 'pacman-retro', title: 'Pac-Runner', category: 'Arcade', logo: '👻', description: 'Mangez les pac-gommes en évitant les fantômes colorés.', isPlayable: false, hearts: 38 },
  { id: 'space-invaders', title: 'Galactic Invaders', category: 'Action', logo: '🚀', description: 'Protégez la terre des vagues extraterrestres.', isPlayable: false, hearts: 41 },
  { id: 'color-switch', title: 'Color Jump', category: 'Arcade', logo: '🌈', description: 'Franchissez les obstacles de couleurs assorties.', isPlayable: false, hearts: 19 },
  { id: 'tetris-brick', title: 'Brick Block Falling', category: 'Réflexion', logo: '🧱', description: 'Empilez les blocs géométriques rétro.', isPlayable: false, hearts: 50 },
];

// Push all 63 real high-fidelity party games
PARTY_GAMES_LIST.forEach((pg) => {
  INITIAL_GAMES.push(pg);
});

// Add simulated catalog of other games to conceptualize +99 games
for (let i = INITIAL_GAMES.length + 1; i <= 105; i++) {
  INITIAL_GAMES.push({
    id: `game-sim-${i}`,
    title: `Mini-Game Adventure ${i}`,
    category: i % 3 === 0 ? 'Arcade' : i % 3 === 1 ? 'Action' : 'Réflexion',
    logo: ['🎯', '🎲', '🎳', '🏎️', '🛹', '👾', '🎨', '🧩', '🎸', '🎤', '🧗'][i % 11],
    description: `Une aventure palpitante de mini-jeu solo et multijoueur numéro ${i}.`,
    isPlayable: false,
    hearts: Math.floor(Math.random() * 30) + 5,
  });
}

// Preloaded mock database profiles to satisfy uniqueness tests
const PRESET_USERS: UserProfile[] = [
  { id: 'usr-1', firstName: 'Koffi', lastName: 'Ok', pseudoName: 'Ok.koff', email: 'koffi@jeuxmobile.com', gender: 'Homme', birthDate: '1995-10-12', birthPlace: 'Lomé', avatar: '{"isCustom":true,"skin":"#C68642","hairStyle":"curly","hairColor":"#111111","eyes":"classic","top":"leather-jacket","topColor":"#111111","bottom":"cargo-pants","bottomColor":"#111111","shoes":"boots","shoesColor":"#111111","accessory":"chain","bgColor":"bg-gradient-to-br from-pink-500 to-rose-600"}', bio: 'Champion de Tic-Tac-Toe de Lomé ! 🥇' },
  { id: 'usr-2', firstName: 'Komlan', lastName: 'K.', pseudoName: 'K. komlan', email: 'komlan@jeuxmobile.com', gender: 'Homme', birthDate: '1998-04-22', birthPlace: 'Dakar', avatar: '{"isCustom":true,"skin":"#C68642","hairStyle":"side-part-sweep","hairColor":"#2e3748","eyes":"classic","top":"hype-hoodie","topColor":"#4b5563","bottom":"baggy-jeans","bottomColor":"#2563EB","shoes":"sneakers","shoesColor":"#FFFFFF","accessory":"none","bgColor":"bg-gradient-to-br from-indigo-500 to-purple-600"}', bio: 'Toujours prêt pour des défis amusants en solo.' },
  { id: 'usr-3', firstName: 'Jean-Pierre', lastName: 'D.', pseudoName: 'J=P-D', email: 'jpd@jeuxmobile.com', gender: 'Homme', birthDate: '1993-01-30', birthPlace: 'Paris', avatar: '{"isCustom":true,"skin":"#FFDBAC","hairStyle":"cap","hairColor":"#E5E7EB","eyes":"cool","top":"street-tshirt","topColor":"#FF007A","bottom":"tech-joggers","bottomColor":"#111111","shoes":"sneakers","shoesColor":"#00DBE9","accessory":"gaming-headset","bgColor":"bg-gradient-to-br from-cyan-500 to-blue-600"}', bio: 'Grand adepte du Quizz et des gages !' },
];

const INITIAL_SUGGESTIONS: FriendSuggestion[] = [
  { id: 'sug-1', pseudoName: 'Ok.koff', avatar: '{"isCustom":true,"skin":"#C68642","hairStyle":"curly","hairColor":"#111111","eyes":"classic","top":"leather-jacket","topColor":"#111111","bottom":"cargo-pants","bottomColor":"#111111","shoes":"boots","shoesColor":"#111111","accessory":"chain","bgColor":"bg-gradient-to-br from-pink-500 to-rose-600"}', bio: 'Passionné de jeux rétro 🎮', gender: 'Homme', isInvited: false, isAccepted: false },
  { id: 'sug-2', pseudoName: 'K. komlan', avatar: '{"isCustom":true,"skin":"#C68642","hairStyle":"side-part-sweep","hairColor":"#2e3748","eyes":"classic","top":"hype-hoodie","topColor":"#4b5563","bottom":"baggy-jeans","bottomColor":"#2563EB","shoes":"sneakers","shoesColor":"#FFFFFF","accessory":"none","bgColor":"bg-gradient-to-br from-indigo-500 to-purple-600"}', bio: 'Compétiteur solo et en team 🏆', gender: 'Homme', isInvited: false, isAccepted: true }, // Already friends to populate chat list
  { id: 'sug-3', pseudoName: 'J=P-D', avatar: '{"isCustom":true,"skin":"#FFDBAC","hairStyle":"cap","hairColor":"#E5E7EB","eyes":"cool","top":"street-tshirt","topColor":"#FF007A","bottom":"tech-joggers","bottomColor":"#111111","shoes":"sneakers","shoesColor":"#00DBE9","accessory":"gaming-headset","bgColor":"bg-gradient-to-br from-cyan-500 to-blue-600"}', bio: 'Toujours prêt pour un gage 💥', gender: 'Homme', isInvited: false, isAccepted: true },    // Already friends to populate chat list
  { id: 'sug-4', pseudoName: 'Amélie', avatar: '{"isCustom":true,"skin":"#FFDBAC","hairStyle":"long","hairColor":"#FF007A","eyes":"classic","top":"crop-top","topColor":"#FF007A","bottom":"skirt","bottomColor":"#111111","shoes":"sneakers","shoesColor":"#FFFFFF","accessory":"none","bgColor":"bg-gradient-to-br from-amber-500 to-orange-600"}', bio: 'Recherche partenaires de jeux de réflexion 🧩', gender: 'Femme', isInvited: false, isAccepted: false },
  { id: 'sug-5', pseudoName: 'Karim', avatar: '{"isCustom":true,"skin":"#C68642","hairStyle":"anime","hairColor":"#000000","eyes":"wink","top":"hoodie","topColor":"#8B5CF6","bottom":"baggy-jeans","bottomColor":"#2563EB","shoes":"sneakers","shoesColor":"#FFFFFF","accessory":"none","bgColor":"bg-gradient-to-br from-emerald-500 to-teal-600"}', bio: 'Ici pour le plaisir ! ✨', gender: 'Homme', isInvited: false, isAccepted: false },
];

// Prepopulated chat dialogues reflecting the croquis requirements perfectly
const INITIAL_CHATS = (mePseudo: string): ChatGroup[] => [
  {
    id: 'chat-komlan',
    name: 'K. komlan',
    isGroup: false,
    members: [mePseudo, 'K. komlan'],
    messages: [
      { id: 'm1', senderId: 'K. komlan', senderName: 'K. komlan', content: 'salut', timestamp: new Date(Date.now() - 3600000) },
      { id: 'm2', senderId: 'me', senderName: mePseudo, content: 'oui, cvt', timestamp: new Date(Date.now() - 3000000) },
      { id: 'm3', senderId: 'K. komlan', senderName: 'K. komlan', content: 'bien et toi', timestamp: new Date(Date.now() - 2400000) },
      { id: 'm4', senderId: 'me', senderName: mePseudo, content: 'bien', timestamp: new Date(Date.now() - 1800000) },
      { id: 'm5', senderId: 'K. komlan', senderName: 'K. komlan', content: 'Ira tu a la fete ?', timestamp: new Date(Date.now() - 1200000) },
    ],
  },
  {
    id: 'chat-jpd',
    name: 'J=P-D',
    isGroup: false,
    members: [mePseudo, 'J=P-D'],
    messages: [
      { id: 'm6', senderId: 'J=P-D', senderName: 'J=P-D', content: 'Hey ! Prêt pour le nouveau tournoi de Memory ? 🧠', timestamp: new Date(Date.now() - 7200000) },
      { id: 'm7', senderId: 'me', senderName: mePseudo, content: 'Toujours prêt ! Que le meilleur gagne.', timestamp: new Date(Date.now() - 6000000) },
    ],
  },
];

export default function App() {
  // Website vs App Mode state (defaults to false for Showcase Website first)
  const [isAppLaunched, setIsAppLaunched] = useState(false);
  const [isMigrating, setIsMigrating] = useState(false);

  // Device layout toggler: true for Phone chassis mockup, false for Full responsive workspace
  const [phoneFrameMode, setPhoneFrameMode] = useState(true);

  // Persistence: Current User profile
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('jeux_mobile_user_profile');
    return saved ? JSON.parse(saved) : null;
  });

  // Navigation tab states: 'jeux' | 'chats' | 'amis' | 'compte'
  const [activeTab, setActiveTab] = useState<'jeux' | 'chats' | 'amis' | 'compte'>('jeux');

  // Interactive configurations
  const [theme, setTheme] = useState<ThemeType>('kinetic');
  const [wallpaper, setWallpaper] = useState('bg-gradient-to-tr from-indigo-100 to-purple-100');
  const [language, setLanguage] = useState<'FR' | 'EN'>('FR');

  // Shared platform records
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [archivedGameIds, setArchivedGameIds] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<FriendSuggestion[]>(INITIAL_SUGGESTIONS);

  // Chat conversation logs state
  const [chatGroups, setChatGroups] = useState<ChatGroup[]>([]);

  // Selected active played game
  const [selectedPlayedGame, setSelectedPlayedGame] = useState<Game | null>(null);

  // Avis / Feedback feed
  const [reviews, setReviews] = useState<FeedbackReview[]>([
    { id: 'rev-1', userPseudo: 'Ok.koff', email: 'koffi@jeuxmobile.com', content: 'Application incroyable ! Le chaton de l\'inscription est tellement amusant, j\'adore comment il ferme les yeux quand je saisis mon mot de passe.', rating: 5, timestamp: new Date(Date.now() - 86400000) },
    { id: 'rev-2', userPseudo: 'J=P-D', email: 'jpd@jeuxmobile.com', content: 'Superbe sélection de jeux. Est-ce qu\'on aura bientôt un mode échecs multijoueurs en ligne ?', rating: 4, timestamp: new Date(Date.now() - 172800000) },
  ]);

  // Admin section display state
  const [showAdminConsole, setShowAdminConsole] = useState(false);

  // Gages system display state
  const [showGagesModule, setShowGagesModule] = useState(false);

  // PWA/App Simulation & Suggestion states
  const [showPwaModal, setShowPwaModal] = useState(false);
  const [pwaStatus, setPwaStatus] = useState<'idle' | 'installing' | 'installed'>(() => {
    return localStorage.getItem('jeux_mobile_pwa_installed') === 'true' ? 'installed' : 'idle';
  });
  const [installProgress, setInstallProgress] = useState(0);
  const [activeInstallStep, setActiveInstallStep] = useState(0);
  const [showAppSuggestionBanner, setShowAppSuggestionBanner] = useState(true);

  // Native prompt support
  const deferredPromptRef = useRef<any>(null);

  useEffect(() => {
    const handleBeforePrompt = (e: any) => {
      e.preventDefault();
      deferredPromptRef.current = e;
    };
    window.addEventListener('beforeinstallprompt', handleBeforePrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforePrompt);
    };
  }, []);

  const handleStartInstallation = async () => {
    if (deferredPromptRef.current) {
      try {
        deferredPromptRef.current.prompt();
        const { outcome } = await deferredPromptRef.current.userChoice;
        if (outcome === 'accepted') {
          setPwaStatus('installed');
          localStorage.setItem('jeux_mobile_pwa_installed', 'true');
          if (currentUser) {
            const updatedProfile = {
              ...currentUser,
              completedDaresCount: (currentUser.completedDaresCount || 0) + 3,
            };
            setCurrentUser(updatedProfile);
            localStorage.setItem('jeux_mobile_user_profile', JSON.stringify(updatedProfile));
          }
          deferredPromptRef.current = null;
          return;
        }
      } catch (err) {
        console.warn("PWA Prompt error, switching to immersive simulated install mode.", err);
      }
    }

    // High fidelity simulation
    setShowPwaModal(true);
    setPwaStatus('installing');
    setInstallProgress(0);
    setActiveInstallStep(0);

    const steps = [
      "Vérification de la compatibilité...",
      "Mise en cache du module Love Or Friendship 💖...",
      "Configuration de l'espace de stockage sécurisé local...",
      "Chargement de la Console de Gages & Défis...",
      "Création du raccourci sur l'écran d'accueil de l'appareil... 📱"
    ];

    let currentProg = 0;
    const interval = setInterval(() => {
      currentProg += 4;
      setInstallProgress(currentProg);
      const stepIndex = Math.floor((currentProg / 100) * steps.length);
      setActiveInstallStep(Math.min(stepIndex, steps.length - 1));

      if (currentProg >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setPwaStatus('installed');
          localStorage.setItem('jeux_mobile_pwa_installed', 'true');
          
          if (currentUser) {
            const updatedProfile = {
              ...currentUser,
              completedDaresCount: (currentUser.completedDaresCount || 0) + 3,
            };
            setCurrentUser(updatedProfile);
            localStorage.setItem('jeux_mobile_user_profile', JSON.stringify(updatedProfile));
          }
        }, 300);
      }
    }, 120);
  };

  const [migrationProgress, setMigrationProgress] = useState(0);
  const [migrationStep, setMigrationStep] = useState('');

  const handleLaunchApp = () => {
    setIsMigrating(true);
    setMigrationProgress(0);
    setMigrationStep("Connexion aux serveurs de jeu sécurisés...");

    const steps = [
      { p: 20, s: "Connexion sécurisée établie !" },
      { p: 45, s: "Initialisation du moteur de gages & du compagnon interactif 🐱..." },
      { p: 75, s: "Chargement de la base de données locale..." },
      { p: 95, s: "Migration réussie vers l'application immersive !" },
      { p: 100, s: "Bienvenue sur Love Or Friendship !" }
    ];

    let currentIdx = 0;
    const timer = setInterval(() => {
      if (currentIdx < steps.length) {
        setMigrationProgress(steps[currentIdx].p);
        setMigrationStep(steps[currentIdx].s);
        currentIdx++;
      } else {
        clearInterval(timer);
        setTimeout(() => {
          setIsAppLaunched(true);
          setIsMigrating(false);
        }, 400);
      }
    }, 450);
  };

  const handleReturnToWebsite = () => {
    setIsAppLaunched(false);
  };

  // Load chats once user profile is active
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('jeux_mobile_user_profile', JSON.stringify(currentUser));
      // Pre-fill chats for this specific user
      setChatGroups(INITIAL_CHATS(currentUser.pseudoName));
    } else {
      localStorage.removeItem('jeux_mobile_user_profile');
      setChatGroups([]);
    }
  }, [currentUser]);

  // Count unreplied admin feedbacks as notification dot
  const adminReplies = reviews.filter((r) => r.adminReply && r.userPseudo === currentUser?.pseudoName);
  const [unreadAdminReplies, setUnreadAdminReplies] = useState(0);

  useEffect(() => {
    if (currentUser) {
      const myReplies = reviews.filter((r) => r.adminReply && r.userPseudo === currentUser.pseudoName);
      setUnreadAdminReplies(myReplies.length);
    }
  }, [reviews, currentUser]);

  const handleRegistrationComplete = (profile: UserProfile) => {
    setCurrentUser(profile);
    setActiveTab('jeux');
  };

  const handleDisconnect = () => {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      setCurrentUser(null);
      setSelectedPlayedGame(null);
    }
  };

  const handleAddNewReview = (newReview: Omit<FeedbackReview, 'id' | 'timestamp'>) => {
    const fullReview: FeedbackReview = {
      ...newReview,
      id: `review-${Date.now()}`,
      timestamp: new Date(),
    };
    setReviews([fullReview, ...reviews]);
  };

  // Map theme variables to CSS styles to feel modern, high-contrast and neon-glowing
  const themeClasses: Record<ThemeType, { bg: string; text: string; accent: string; card: string }> = {
    kinetic: {
      bg: 'bg-kinetic-bg scanline',
      text: 'text-white',
      accent: 'kinetic-rose',
      card: 'kinetic-glass',
    },
    clair: {
      bg: 'bg-neutral-50',
      text: 'text-neutral-800',
      accent: 'indigo',
      card: 'bg-white border-neutral-200/80 shadow-sm',
    },
    sombre: {
      bg: 'bg-neutral-950',
      text: 'text-neutral-100',
      accent: 'indigo',
      card: 'bg-neutral-900/90 border-neutral-800/60 shadow-[0_0_15px_rgba(0,0,0,0.5)]',
    },
    amour: {
      bg: 'bg-rose-950',
      text: 'text-rose-100',
      accent: 'pink',
      card: 'bg-rose-900/40 border-rose-800/50',
    },
    joyeux: {
      bg: 'bg-amber-950',
      text: 'text-amber-100',
      accent: 'amber',
      card: 'bg-amber-900/40 border-amber-800/50',
    },
  };

  const activeTheme = themeClasses[theme];

  // Helper lists of pseudonyms for unique check
  const allTakenPseudos = [
    ...PRESET_USERS.map((u) => u.pseudoName),
    ...reviews.map((r) => r.userPseudo),
  ];

  return (
    <div className="w-full min-h-screen bg-neutral-950 text-slate-100 font-sans flex flex-col p-4 md:p-8 relative overflow-hidden select-none">
      {/* BACKGROUND GRAPHIC STARS / BLUR */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full mix-blend-screen filter blur-3xl pointer-events-none"></div>

      {/* GLOWING APP RECOMMENDATION & WEBSITE / PWA BANNER */}
      {showAppSuggestionBanner && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-7xl mx-auto mb-4 bg-gradient-to-r from-neutral-900 via-indigo-950/85 to-neutral-900 border border-indigo-500/20 px-4 py-2.5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-3 z-30 shadow-[0_0_20px_rgba(99,102,241,0.15)] relative shrink-0"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-xl animate-pulse">✨</span>
            <div className="text-left">
              <span className="bg-indigo-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide mr-2">
                EXCLUSIF
              </span>
              <span className="text-xs text-neutral-200 font-medium">
                {phoneFrameMode 
                  ? "Vous êtes sur la version Mobile ! Souhaitez-vous basculer sur l'application Web Plein Écran pour plus de confort ?"
                  : "Vous profitez du portail Web ! Activez le mode Téléphone pour y jouer comme sur un vrai smartphone ou installez l'app."
                }
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {phoneFrameMode ? (
              <button
                onClick={() => setPhoneFrameMode(false)}
                className="bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-black px-3 py-1.5 rounded-xl transition-all uppercase"
              >
                Plein Écran 💻
              </button>
            ) : (
              <button
                onClick={() => setPhoneFrameMode(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black px-3 py-1.5 rounded-xl transition-all uppercase shadow-md"
              >
                Téléphone 📱
              </button>
            )}
            
            {pwaStatus !== 'installed' && (
              <button
                onClick={handleStartInstallation}
                className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white text-[10px] font-black px-3 py-1.5 rounded-xl transition-all uppercase shadow-md flex items-center gap-1"
              >
                <span>⚡</span> Installer l'App
              </button>
            )}

            <button
              onClick={() => setShowAppSuggestionBanner(false)}
              className="text-neutral-500 hover:text-neutral-300 p-1 text-xs font-bold transition-all ml-1.5"
              title="Fermer"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}

      {/* HEADER INTEGRATED FROM THE IMMERSIVE THEME */}
      <header className="flex flex-col sm:flex-row justify-between items-center mb-6 md:mb-8 shrink-0 gap-4 w-full max-w-7xl mx-auto z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl overflow-hidden flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.15)] border border-neutral-800">
            <img
              src="/src/assets/images/app_logo_brand_1782386897298.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tighter uppercase text-white">Love Or Friendship</h1>
        </div>
        <div className="flex items-center gap-3">
          {isAppLaunched && (
            <button
              onClick={handleReturnToWebsite}
              className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white text-xs font-bold rounded-full border border-neutral-800 transition-all active:scale-95 flex items-center gap-1.5 shadow-md"
            >
              ← Revenir au Site Web
            </button>
          )}
          <div className="px-6 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-400 text-xs md:text-sm font-medium">
            Plateforme de Jeux Mobile • <span className="text-indigo-400">v1.0.4</span>
          </div>
        </div>
      </header>

      {isMigrating ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 z-10 space-y-6 max-w-md mx-auto my-auto min-h-[400px]">
          <div className="w-20 h-20 bg-gradient-to-tr from-pink-500 via-rose-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-pink-500/20 animate-bounce">
            <span className="text-3xl">⚡</span>
          </div>
          <div className="space-y-2 w-full">
            <h3 className="text-xl font-black uppercase tracking-wider text-white">Migration en cours...</h3>
            <p className="text-xs text-indigo-400 font-bold min-h-[1.5rem]">{migrationStep}</p>
          </div>
          <div className="w-full bg-neutral-900 border border-neutral-800 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-500 h-full transition-all duration-300"
              style={{ width: `${migrationProgress}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-neutral-500">Préparez-vous à l'immersion totale ! 📱</p>
        </div>
      ) : !isAppLaunched ? (
        <div className="flex-1 overflow-y-auto z-10 w-full">
          <ShowcaseWebsite
            onLaunchApp={handleLaunchApp}
            onInstallPwa={handleStartInstallation}
            pwaStatus={pwaStatus}
            games={games}
            reviews={reviews}
          />
        </div>
      ) : (
        /* MAIN CONTAINER */
        <main className="flex-1 flex flex-col lg:flex-row gap-6 md:gap-8 items-center justify-center overflow-hidden w-full max-w-7xl mx-auto z-10 relative">
        {/* FLOATING ACTION PANELS - SIDE CONTROLLER */}
        <div className="mb-4 lg:mb-0 lg:mr-2 flex flex-col gap-2.5 shrink-0 w-full lg:w-72">
          <div className="bg-neutral-900/90 backdrop-blur-md p-4 rounded-2xl border border-neutral-800 shadow-xl space-y-4">
            <div className="flex items-center gap-1.5 pb-2 border-b border-neutral-800">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h1 className="font-bold text-sm text-white tracking-tight">Console Contrôleur</h1>
            </div>

            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Démonstrateur MVP de l'écosystème Love Or Friendship. Profitez du compagnon félin à l'inscription, du chat temps-réel simulé, et de nos jeux rétro entièrement codés en local.
            </p>

            {/* Toggle View Mode Button */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider block">Mode d'affichage</span>
              <div className="grid grid-cols-2 gap-1.5 bg-black/50 p-1 rounded-xl border border-neutral-800">
                <button
                  onClick={() => setPhoneFrameMode(true)}
                  className={`py-1.5 text-[10px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all ${
                    phoneFrameMode ? 'bg-indigo-600 text-white shadow-md' : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  Téléphone
                </button>
                <button
                  onClick={() => setPhoneFrameMode(false)}
                  className={`py-1.5 text-[10px] font-bold rounded-lg flex items-center justify-center gap-1 transition-all ${
                    !phoneFrameMode ? 'bg-indigo-600 text-white shadow-md' : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  Plein Écran
                </button>
              </div>
            </div>

            {/* Secret/Backoffice Admin Switcher Button */}
            <button
              onClick={() => setShowAdminConsole(!showAdminConsole)}
              className="w-full text-xs bg-indigo-900/40 hover:bg-indigo-900/60 border border-indigo-500/20 text-indigo-300 font-bold py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm"
            >
              <Shield className="w-4 h-4 text-indigo-400" />
              Accès Administrateur Backoffice
            </button>

            {/* Application Autonome Section */}
            <div className="pt-3 border-t border-neutral-800 space-y-2">
              <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider block">Application Autonome</span>
              {pwaStatus === 'installed' ? (
                <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-xl p-2.5 flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-emerald-500/10 text-emerald-400 rounded-lg flex items-center justify-center text-sm font-bold shrink-0">
                    ✓
                  </div>
                  <div>
                    <h5 className="text-[10px] font-bold text-white uppercase">App Installée !</h5>
                    <p className="text-[9px] text-emerald-300">Badge "Pionnier" débloqué 🌟</p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleStartInstallation}
                  className="w-full text-xs bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 animate-pulse"
                >
                  <span>⚡</span>
                  Installer l'app mobile
                </button>
              )}
            </div>
          </div>
        </div>

        {/* CORE FRAME CONTAINER */}
        <div
          className={`transition-all duration-500 relative flex flex-col overflow-hidden ${
            phoneFrameMode
              ? 'w-[360px] h-[650px] bg-[#111] rounded-[3rem] border-[6px] border-neutral-800 relative shadow-[0_0_50px_rgba(0,0,0,0.8)]'
              : 'flex-1 w-full h-[650px] bg-[#111] rounded-3xl shadow-2xl border border-neutral-800'
          }`}
        >
          {/* PHONE DECORATIVE NOTCH & SPEAKER (Visible only in Phone Mockup View) */}
          {phoneFrameMode && (
            <div className="absolute top-2 inset-x-0 h-4 z-40 flex justify-center pointer-events-none select-none">
              {/* Speaker bar */}
              <div className="w-20 h-4 bg-black rounded-full flex items-center justify-center relative border border-neutral-800/40">
                <div className="w-10 h-1 bg-neutral-900 rounded-full"></div>
                {/* Camera dot */}
                <div className="absolute right-3 w-1.5 h-1.5 bg-neutral-950 rounded-full"></div>
              </div>
            </div>
          )}

          {/* INNER SCREEN PORTAL */}
          <div
            className={`flex-1 flex flex-col relative h-full rounded-[2.5rem] overflow-hidden ${
              phoneFrameMode ? 'pt-6' : ''
            } ${
              theme === 'kinetic' ? '' : (wallpaper === 'custom-stars' ? 'bg-indigo-950 text-yellow-100 stars-grid' : wallpaper)
            } ${activeTheme.bg} ${activeTheme.text}`}
          >
            {/* PHONE STATUS HEADER (Wi-Fi, Time, Battery) */}
            {phoneFrameMode && (
              <div className="h-6 px-6 pt-1 flex justify-between items-center text-[10px] text-neutral-500 font-semibold z-35 bg-transparent select-none shrink-0">
                <span>10:14 ⏰</span>
                <div className="flex items-center gap-1">
                  <span>📶</span>
                  <span>🛜</span>
                  <span>🔋 100%</span>
                </div>
              </div>
            )}

            {/* MAIN CONTENT CHANGER */}
            <div className="flex-1 overflow-hidden relative flex flex-col">
              <AnimatePresence mode="wait">
                {/* SUB-VIEW A: REGISTRATION ONBOARDING FLOW */}
                {!currentUser ? (
                  <motion.div
                    key="onboarding"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1"
                  >
                    <RegistrationFlow
                      onComplete={handleRegistrationComplete}
                      existingUsers={allTakenPseudos}
                    />
                  </motion.div>
                ) : (
                  /* SUB-VIEW B: INNER APP NAVIGATION PAGES */
                  <motion.div
                    key="app-pages"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col h-full overflow-hidden"
                  >
                    <AnimatePresence mode="wait">
                      {activeTab === 'jeux' && (
                        <motion.div
                          key="jeux-tab"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="flex-1 overflow-hidden"
                        >
                          <HomeDashboard
                            currentUser={currentUser}
                            games={games}
                            setGames={setGames}
                            favorites={favorites}
                            setFavorites={setFavorites}
                            archivedGameIds={archivedGameIds}
                            setArchivedGameIds={setArchivedGameIds}
                            currentTheme={theme}
                            setTheme={setTheme}
                            onSelectGame={(g) => setSelectedPlayedGame(g)}
                            onSubmitReview={handleAddNewReview}
                            activeLanguage={language}
                            setActiveLanguage={setLanguage}
                            backgroundWallpaper={wallpaper}
                            setBackgroundWallpaper={setWallpaper}
                            adminMessagesCount={unreadAdminReplies}
                            onOpenNotifications={() => {
                              alert(`Messages de l'Admin:\n\n` + adminReplies.map(r => `Avis: "${r.content}"\nRéponse: "${r.adminReply}"`).join('\n\n'));
                              setUnreadAdminReplies(0);
                            }}
                            onOpenGages={() => setShowGagesModule(true)}
                          />
                        </motion.div>
                      )}

                      {activeTab === 'chats' && (
                        <motion.div
                          key="chats-tab"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="flex-1 overflow-hidden"
                        >
                          <ChatSection
                            currentUser={currentUser}
                            chatGroups={chatGroups}
                            setChatGroups={setChatGroups}
                          />
                        </motion.div>
                      )}

                      {activeTab === 'amis' && (
                        <motion.div
                          key="amis-tab"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="flex-1 overflow-hidden"
                        >
                          <FriendsSection
                            currentUser={currentUser}
                            suggestions={suggestions}
                            setSuggestions={setSuggestions}
                            chatGroups={chatGroups}
                            setChatGroups={setChatGroups}
                            onGoToChat={() => setActiveTab('chats')}
                          />
                        </motion.div>
                      )}

                      {activeTab === 'compte' && (
                        <motion.div
                          key="compte-tab"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          className="flex-1 overflow-hidden"
                        >
                          <AccountSection
                            currentUser={currentUser}
                            setCurrentUser={setCurrentUser}
                            existingUsers={allTakenPseudos}
                            onDisconnect={handleDisconnect}
                            currentTheme={theme}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* BOTTOM PERSISTENT NAVIGATION FOOTER BAR */}
                    <nav className={`h-14 flex items-center justify-around px-4 select-none shrink-0 z-10 relative transition-all duration-300 ${
                      theme === 'kinetic'
                        ? 'bg-[#0d0a14]/90 border-t border-kinetic-rose/25 shadow-[0_-5px_20px_rgba(255,0,122,0.1)]'
                        : 'bg-neutral-900 border-t border-neutral-800'
                    }`}>
                      {/* 1. Jouer / Jeux */}
                      <button
                        onClick={() => setActiveTab('jeux')}
                        className={`flex flex-col items-center gap-1 transition-all ${
                          activeTab === 'jeux'
                            ? (theme === 'kinetic' ? 'text-kinetic-rose font-black scale-105 filter drop-shadow-[0_0_5px_rgba(255,0,122,0.5)]' : 'text-indigo-400 font-bold scale-105')
                            : (theme === 'kinetic' ? 'text-neutral-400 hover:text-kinetic-cyan' : 'text-neutral-500 hover:text-neutral-400')
                        }`}
                      >
                        <Gamepad2 className="w-5 h-5 animate-pulse" />
                        <span className="text-[9px]">Jouer</span>
                      </button>

                      {/* 2. Chats */}
                      <button
                        onClick={() => setActiveTab('chats')}
                        className={`flex flex-col items-center gap-1 transition-all ${
                          activeTab === 'chats'
                            ? (theme === 'kinetic' ? 'text-kinetic-rose font-black scale-105 filter drop-shadow-[0_0_5px_rgba(255,0,122,0.5)]' : 'text-indigo-400 font-bold scale-105')
                            : (theme === 'kinetic' ? 'text-neutral-400 hover:text-kinetic-cyan' : 'text-neutral-500 hover:text-neutral-400')
                        }`}
                      >
                        <MessageSquare className="w-5 h-5" />
                        <span className="text-[9px]">Chats</span>
                      </button>

                      {/* 3. Amis Search */}
                      <button
                        onClick={() => setActiveTab('amis')}
                        className={`flex flex-col items-center gap-1 transition-all ${
                          activeTab === 'amis'
                            ? (theme === 'kinetic' ? 'text-kinetic-rose font-black scale-105 filter drop-shadow-[0_0_5px_rgba(255,0,122,0.5)]' : 'text-indigo-400 font-bold scale-105')
                            : (theme === 'kinetic' ? 'text-neutral-400 hover:text-kinetic-cyan' : 'text-neutral-500 hover:text-neutral-400')
                        }`}
                      >
                        <Heart className="w-5 h-5" />
                        <span className="text-[9px]">Amis</span>
                      </button>

                      {/* 4. Mon Compte */}
                      <button
                        onClick={() => setActiveTab('compte')}
                        className={`flex flex-col items-center gap-1 transition-all ${
                          activeTab === 'compte'
                            ? (theme === 'kinetic' ? 'text-kinetic-rose font-black scale-105 filter drop-shadow-[0_0_5px_rgba(255,0,122,0.5)]' : 'text-indigo-400 font-bold scale-105')
                            : (theme === 'kinetic' ? 'text-neutral-400 hover:text-kinetic-cyan' : 'text-neutral-500 hover:text-neutral-400')
                        }`}
                      >
                        <User className="w-5 h-5" />
                        <span className="text-[9px]">Mon Compte</span>
                      </button>
                    </nav>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* IMMERSIVE PLAYING GAME CENTER PANEL */}
              <AnimatePresence>
                {currentUser && selectedPlayedGame && (
                  <motion.div
                    initial={{ opacity: 0, y: 300 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 300 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                    className="absolute inset-0 z-40 bg-slate-900"
                  >
                    <GamesCenter
                      currentUser={currentUser}
                      game={selectedPlayedGame}
                      onClose={() => setSelectedPlayedGame(null)}
                      onNavigateToTab={(tab) => setActiveTab(tab as any)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* IMMERSIVE ADMIN CONSOLE DRAWER */}
              <AnimatePresence>
                {showAdminConsole && (
                  <motion.div
                    initial={{ opacity: 0, x: -300 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -300 }}
                    transition={{ type: 'spring', damping: 22, stiffness: 180 }}
                    className="absolute inset-0 z-50 bg-slate-900"
                  >
                    <AdminSection
                      reviews={reviews}
                      setReviews={setReviews}
                      usersList={PRESET_USERS}
                      onClose={() => setShowAdminConsole(false)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* IMMERSIVE GAGES SYSTEM DRAWER */}
              <AnimatePresence>
                {currentUser && showGagesModule && (
                  <motion.div
                    initial={{ opacity: 0, x: 300 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 300 }}
                    transition={{ type: 'spring', damping: 22, stiffness: 180 }}
                    className="absolute inset-0 z-50 bg-neutral-950"
                  >
                    <GagesModule
                      currentUser={currentUser}
                      onUpdateProfile={setCurrentUser}
                      suggestions={suggestions}
                      onClose={() => setShowGagesModule(false)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
      )}

      {/* FOOTER INTEGRATED FROM THE IMMERSIVE THEME */}
      <footer className="mt-6 md:mt-8 shrink-0 flex flex-col sm:flex-row justify-between items-center text-[10px] text-neutral-600 uppercase tracking-widest w-full max-w-7xl mx-auto gap-2 z-10">
        <div>PWA Intégrée • Backend Temps Réel Haute Performance</div>
        <div>© 2026 Love Or Friendship Studio</div>
      </footer>

      {/* GORGEOUS SIMULATED PWA INSTALLATION MODAL */}
      <AnimatePresence>
        {showPwaModal && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 max-w-sm w-full shadow-[0_0_50px_rgba(99,102,241,0.2)] relative text-slate-100 select-none"
            >
              {pwaStatus === 'installing' ? (
                <div className="text-center space-y-5 py-4">
                  {/* Glowing progress wheel */}
                  <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" strokeWidth="6" stroke="#262626" fill="transparent" />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        strokeWidth="6"
                        stroke="#6366f1"
                        fill="transparent"
                        strokeDasharray="264"
                        strokeDashoffset={264 - (264 * installProgress) / 100}
                        className="transition-all duration-150 ease-out"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-sm font-black text-white">{installProgress}%</span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-extrabold text-xs text-indigo-400 uppercase tracking-widest animate-pulse">
                      Installation en cours...
                    </h4>
                    <p className="text-[10px] text-neutral-400 h-8 flex items-center justify-center px-4 leading-normal">
                      {activeInstallStep === 0 && "Vérification de la compatibilité..."}
                      {activeInstallStep === 1 && "Mise en cache du module Love Or Friendship 💖..."}
                      {activeInstallStep === 2 && "Configuration de l'espace de stockage sécurisé local..."}
                      {activeInstallStep === 3 && "Chargement de la Console de Gages & Défis..."}
                      {activeInstallStep === 4 && "Création du raccourci sur l'écran d'accueil de l'appareil... 📱"}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-neutral-800">
                    <div className="w-12 h-12 bg-white rounded-xl overflow-hidden flex items-center justify-center shadow-md shrink-0 border border-neutral-800">
                      <img
                        src="/src/assets/images/app_logo_brand_1782386897298.jpg"
                        alt="App Logo"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-white uppercase tracking-tight">Love Or Friendship</h3>
                      <p className="text-[10px] text-neutral-400">Plateforme de Jeux • Gratuit & Sécurisé</p>
                    </div>
                  </div>

                  {pwaStatus === 'installed' ? (
                    <div className="text-center py-4 space-y-4">
                      <div className="w-16 h-16 bg-emerald-500/15 text-emerald-400 rounded-full flex items-center justify-center text-3xl mx-auto border border-emerald-500/30 animate-bounce">
                        🎉
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-black text-xs text-white uppercase tracking-wider">Application Installée !</h4>
                        <p className="text-[10px] text-neutral-400 px-2 leading-relaxed">
                          Félicitations ! Vous avez débloqué le badge unique <span className="text-amber-400 font-bold">"Pionnier de l'App" 🌟</span> dans votre profil et gagné <span className="text-indigo-400 font-bold">+3 gages complétés</span> en bonus !
                        </p>
                      </div>
                      <button
                        onClick={() => setShowPwaModal(false)}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-2.5 rounded-xl text-xs uppercase transition-all"
                      >
                        Super, merci ! 🚀
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-[11px] text-neutral-300 leading-relaxed">
                        Installez <strong>Love Or Friendship</strong> sur votre appareil pour profiter d'une expérience de jeu autonome, rapide, et accédez-y directement depuis votre écran d'accueil.
                      </p>

                      <ul className="space-y-2 text-[10px] text-neutral-400">
                        <li className="flex items-center gap-2">
                          <span className="text-indigo-400 font-bold">✓</span> Jeux et Chat disponibles hors-ligne à 100%
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-indigo-400 font-bold">✓</span> Notifications instantanées pour vos gages & messages
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-indigo-400 font-bold">✓</span> Performance optimisée sans les barres de navigateur
                        </li>
                      </ul>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <button
                          onClick={() => setShowPwaModal(false)}
                          className="bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 text-neutral-300 text-xs font-bold py-2.5 rounded-xl transition-all"
                        >
                          Plus tard
                        </button>
                        <button
                          onClick={handleStartInstallation}
                          className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black py-2.5 rounded-xl shadow-md transition-all uppercase tracking-wider"
                        >
                          Installer ⚡
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
