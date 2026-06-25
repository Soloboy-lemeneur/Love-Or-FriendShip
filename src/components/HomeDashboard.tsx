/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { Game, ThemeType, FeedbackReview } from '../types';
import { Search, Heart, Bookmark, Share2, MoreVertical, Settings, Sparkles, Image, Check, Star, Globe, MessageSquareWarning } from 'lucide-react';
import AvatarRenderer from './AvatarRenderer';

interface HomeDashboardProps {
  currentUser: any;
  games: Game[];
  setGames: React.Dispatch<React.SetStateAction<Game[]>>;
  favorites: string[];
  setFavorites: React.Dispatch<React.SetStateAction<string[]>>;
  archivedGameIds: string[];
  setArchivedGameIds: React.Dispatch<React.SetStateAction<string[]>>;
  currentTheme: ThemeType;
  setTheme: (t: ThemeType) => void;
  onSelectGame: (g: Game) => void;
  onSubmitReview: (review: Omit<FeedbackReview, 'id' | 'timestamp'>) => void;
  activeLanguage: 'FR' | 'EN';
  setActiveLanguage: (l: 'FR' | 'EN') => void;
  backgroundWallpaper: string;
  setBackgroundWallpaper: (w: string) => void;
  adminMessagesCount: number;
  onOpenNotifications: () => void;
  onOpenGages: () => void;
}

const WALLPAPER_PRESETS = [
  'bg-slate-100',
  'bg-gradient-to-tr from-indigo-100 to-purple-100',
  'bg-gradient-to-tr from-rose-100 to-pink-100',
  'bg-gradient-to-tr from-orange-100 to-amber-100',
  'bg-slate-900 text-white',
  'custom-stars'
];

export default function HomeDashboard({
  currentUser,
  games,
  setGames,
  favorites,
  setFavorites,
  archivedGameIds,
  setArchivedGameIds,
  currentTheme,
  setTheme,
  onSelectGame,
  onSubmitReview,
  activeLanguage,
  setActiveLanguage,
  backgroundWallpaper,
  setBackgroundWallpaper,
  adminMessagesCount,
  onOpenNotifications,
  onOpenGages,
}: HomeDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [activeMenuTab, setActiveMenuTab] = useState<'settings' | 'wallpaper' | 'archive' | 'language' | 'feedback'>('settings');

  // Alternating Logo and Avatar state (15 seconds each)
  const [showAppLogo, setShowAppLogo] = useState(true);

  // User feedback form
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'success'>('idle');

  // Custom Wallpaper upload simulation
  const [customWallpaper, setCustomWallpaper] = useState<string | null>(null);

  // Bandes d'annonce (Trailers / Carousel)
  const [activeTrailerIndex, setActiveTrailerIndex] = useState(0);
  const featuredTrailers = [
    { title: 'Love Or Friendship', emoji: '💖', tag: 'Social / Psychologique', color: 'from-rose-500 via-pink-600 to-indigo-600', desc: 'Amour fusionnel ou amitié pure ? Testez votre complicité maintenant !' },
    { title: 'Tic-Tac-Toe Arena', emoji: '⚔️', tag: 'Action Intense', color: 'from-blue-600 to-cyan-500', desc: 'Affrontez l\'IA ultime ou vos amis en mode hors-ligne !' },
    { title: 'Memory Match Master', emoji: '🧠', tag: 'Réflexion', color: 'from-indigo-600 to-purple-500', desc: 'Entraînez votre cerveau à retrouver les paires secrètes.' },
    { title: 'Quiz Challenge', emoji: '💡', tag: 'Connaissances', color: 'from-amber-500 to-orange-600', desc: 'Devancez vos adversaires et répondez aux questions corsées !' },
    { title: 'Snake Survival', emoji: '🐍', tag: 'Rétro / Arcade', color: 'from-emerald-600 to-teal-500', desc: 'Faites grandir votre serpent sans toucher les murs !' },
  ];

  // Rotate trailers every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTrailerIndex((prev) => (prev + 1) % featuredTrailers.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Alternating Header Logo / User Avatar every 15 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setShowAppLogo((prev) => !prev);
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleToggleFavorite = (gameId: string) => {
    if (favorites.includes(gameId)) {
      setFavorites(favorites.filter(id => id !== gameId));
      setGames(prev => prev.map(g => g.id === gameId ? { ...g, hearts: g.hearts - 1 } : g));
    } else {
      setFavorites([...favorites, gameId]);
      setGames(prev => prev.map(g => g.id === gameId ? { ...g, hearts: g.hearts + 1 } : g));
    }
  };

  const handleToggleArchive = (gameId: string) => {
    if (archivedGameIds.includes(gameId)) {
      setArchivedGameIds(archivedGameIds.filter(id => id !== gameId));
    } else {
      setArchivedGameIds([...archivedGameIds, gameId]);
    }
  };

  const handleShareGame = (gameTitle: string) => {
    const inviteLink = `${window.location.origin}/?joinGame=${encodeURIComponent(gameTitle)}&host=${currentUser?.pseudoName || 'joueur'}`;
    navigator.clipboard.writeText(inviteLink);
    alert(`Lien d'invitation WhatsApp copié pour ${gameTitle} !\n\nPartagez-le avec vos amis !`);
  };

  const handleCustomWallpaperUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const resultStr = event.target.result as string;
          setCustomWallpaper(resultStr);
          setBackgroundWallpaper(resultStr);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;

    onSubmitReview({
      userPseudo: currentUser?.pseudoName || 'Joueur Anonyme',
      email: currentUser?.email || 'anonyme@jeuxmobile.com',
      content: feedbackText,
      rating: feedbackRating,
    });

    setFeedbackText('');
    setFeedbackStatus('success');
    setTimeout(() => setFeedbackStatus('idle'), 3000);
  };

  const filteredGames = games.filter(g =>
    g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full overflow-hidden select-none">
      {/* HEADER SECTION */}
      <header className={`px-4 py-3 flex items-center justify-between relative z-10 shrink-0 ${
        currentTheme === 'kinetic' ? 'bg-kinetic-dark/85 backdrop-blur-md border-b border-kinetic-rose/25 text-white' : 'bg-white/85 backdrop-blur-md border-b border-slate-100 text-slate-800'
      }`}>
        {/* LOGO / AVATAR - ALTERNATING EVERY 15 SECONDS */}
        <div className="w-10 h-10 overflow-hidden relative rounded-xl">
          <AnimatePresence mode="wait">
            {showAppLogo ? (
              <motion.div
                key="logo"
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="w-full h-full bg-white flex items-center justify-center shadow-sm border border-slate-100"
              >
                <img
                  src="/src/assets/images/app_logo_brand_1782386897298.jpg"
                  alt="App Logo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ) : (
              <motion.div
                key="avatar"
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="w-full h-full"
              >
                <AvatarRenderer
                  avatarString={currentUser?.avatar || '🐱'}
                  size="sm"
                  mode="head"
                  className="w-full h-full rounded-2xl"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SEARCH BAR */}
        <div className="flex-1 mx-3.5 relative">
          <Search className={`absolute left-2.5 top-2.5 w-4 h-4 ${
            currentTheme === 'kinetic' ? 'text-kinetic-cyan' : 'text-slate-400'
          }`} />
          <input
            type="text"
            placeholder={activeLanguage === 'FR' ? "Rechercher un jeu..." : "Search a game..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-8 pr-3 py-1.5 text-xs rounded-full focus:outline-none focus:ring-2 transition-all ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-bg/50 border border-kinetic-rose/35 text-white placeholder-neutral-400 focus:bg-kinetic-dark focus:ring-kinetic-rose/40'
                : 'bg-slate-50 border border-slate-100 text-slate-800 focus:bg-white focus:ring-indigo-500/10'
            }`}
          />
        </div>

        {/* NOTIFICATION DOTS / 3-DOTS BUTTON */}
        <div className="flex items-center gap-1">
          {adminMessagesCount > 0 && (
            <button
              onClick={onOpenNotifications}
              className={`relative p-1.5 rounded-lg transition-colors ${
                currentTheme === 'kinetic' ? 'bg-kinetic-rose/20 text-kinetic-rose' : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
              }`}
              title="Message de l'administrateur"
            >
              <Star className="w-4 h-4 fill-current animate-bounce" />
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] font-bold px-1 rounded-full border border-white">
                {adminMessagesCount}
              </span>
            </button>
          )}

          <button
            onClick={() => {
              setShowMenu(!showMenu);
              setActiveMenuTab('settings');
            }}
            className={`p-1.5 rounded-lg transition-all active:scale-95 ${
              currentTheme === 'kinetic' ? 'text-kinetic-cyan hover:bg-kinetic-cyan/15' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* DYNAMIC SCROLL CONTAINER */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {/* CAROUSEL / BANDES D'ANNONCE */}
        {searchQuery === '' && (
          <div>
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-2">
              {activeLanguage === 'FR' ? 'Bandes d\'annonces' : 'Trending Trailers'}
            </h3>
            <div className="relative h-28 w-full rounded-2xl overflow-hidden shadow-sm">
              <AnimatePresence mode="wait">
                {featuredTrailers.map((trailer, idx) => (
                  idx === activeTrailerIndex && (
                    <motion.div
                      key={trailer.title}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className={`absolute inset-0 bg-gradient-to-br ${trailer.color} p-4 text-white flex flex-col justify-between`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="bg-white/20 backdrop-blur-xs text-[10px] font-bold px-2 py-0.5 rounded-full">
                          {trailer.tag}
                        </span>
                        <span className="text-2xl">{trailer.emoji}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm tracking-tight">{trailer.title}</h4>
                        <p className="text-[10px] text-white/80 line-clamp-1">{trailer.desc}</p>
                      </div>
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* SYSTEME DE GAGES BANNER */}
        <div className={`p-3.5 rounded-2xl flex items-center justify-between gap-3 shrink-0 transition-all ${
          currentTheme === 'kinetic'
            ? 'kinetic-glass border border-kinetic-rose/30 shadow-[0_0_15px_rgba(255,0,122,0.15)] glow-card-rose'
            : 'bg-gradient-to-r from-neutral-900 via-indigo-950 to-neutral-900 border border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.15)]'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 animate-pulse border ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-rose/20 border-kinetic-rose/30 text-kinetic-rose'
                : 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400'
            }`}>
              💥
            </div>
            <div>
              <h4 className="font-extrabold text-xs text-white tracking-tight uppercase italic flex items-center gap-1.5">
                {activeLanguage === 'FR' ? 'Système de Gages' : 'Dares & Challenges'}
                <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded-full ${
                  currentTheme === 'kinetic' ? 'bg-kinetic-rose text-white' : 'bg-indigo-500 text-white'
                }`}>
                  NOUVEAU
                </span>
              </h4>
              <p className={`text-[10px] mt-0.5 ${
                currentTheme === 'kinetic' ? 'text-slate-300 font-medium' : 'text-indigo-200'
              }`}>
                {activeLanguage === 'FR' ? 'Défiez vos amis & relevez des défis amusants.' : 'Challenge friends & complete funny tasks.'}
              </p>
              <div className={`text-[9px] font-bold mt-1 flex items-center gap-1 px-2 py-0.5 rounded-md w-max border ${
                currentTheme === 'kinetic'
                  ? 'bg-kinetic-cyan/15 text-kinetic-cyan border-kinetic-cyan/20'
                  : 'bg-amber-950/40 text-amber-400 border-amber-500/10'
              }`}>
                🏆 {activeLanguage === 'FR' ? 'Gages complétés :' : 'Completed Dares :'} {currentUser?.completedDaresCount || 0}
              </div>
            </div>
          </div>
          <button
            onClick={onOpenGages}
            className={`text-[10px] font-black px-3.5 py-2 rounded-xl transition-all active:scale-95 shrink-0 uppercase tracking-wider ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-cyan hover:bg-kinetic-cyan/85 text-black font-extrabold glow-btn-cyan shadow-md'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md'
            }`}
          >
            {activeLanguage === 'FR' ? 'Ouvrir' : 'Open'}
          </button>
        </div>

        {/* GAMES SECTION */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase">
              {activeLanguage === 'FR' ? `Tous les jeux (${filteredGames.length})` : `All games (${filteredGames.length})`}
            </h3>
            <span className="text-[10px] text-indigo-500 font-medium font-mono">
              +99 {activeLanguage === 'FR' ? 'prochainement' : 'coming soon'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {filteredGames.map((game) => {
              const isFav = favorites.includes(game.id);
              const isArch = archivedGameIds.includes(game.id);

              return (
                <motion.div
                  key={game.id}
                  layoutId={`game-card-${game.id}`}
                  className={`p-3 rounded-2xl flex items-center justify-between gap-3 transition-all ${
                    currentTheme === 'kinetic'
                      ? 'kinetic-glass border border-kinetic-rose/15 hover:border-kinetic-cyan/40 hover:shadow-[0_0_15px_rgba(0,219,233,0.15)]'
                      : 'bg-white/80 backdrop-blur-xs border border-slate-100 hover:border-indigo-100 shadow-xs'
                  }`}
                >
                  {/* Game Icon & Info */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-inner shrink-0 ${
                      currentTheme === 'kinetic' ? 'bg-kinetic-dark border border-kinetic-rose/25 text-white' : 'bg-slate-50 border border-slate-100 text-slate-800'
                    }`}>
                      {game.logo}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h4 className={`font-bold text-xs truncate ${
                          currentTheme === 'kinetic' ? 'text-white' : 'text-slate-800'
                        }`}>{game.title}</h4>
                        {game.isPlayable ? (
                          <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded-full border ${
                            currentTheme === 'kinetic'
                              ? 'bg-kinetic-cyan/15 text-kinetic-cyan border-kinetic-cyan/30'
                              : 'bg-green-50 text-green-600 border-green-100'
                          }`}>
                            MVP LIVE
                          </span>
                        ) : (
                          <span className={`text-[8px] font-medium px-1.5 py-0.2 rounded-full border ${
                            currentTheme === 'kinetic'
                              ? 'bg-kinetic-rose/15 text-kinetic-rose border-kinetic-rose/20'
                              : 'bg-slate-100 text-slate-500 border-transparent'
                          }`}>
                            Bêta
                          </span>
                        )}
                      </div>
                      <p className={`text-[10px] truncate mt-0.5 ${
                        currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-400'
                      }`}>{game.description}</p>
                      <div className="flex gap-2 mt-1">
                        <span className={`text-[8px] px-1.5 py-0.5 rounded ${
                          currentTheme === 'kinetic' ? 'text-kinetic-cyan bg-kinetic-cyan/10 border border-kinetic-cyan/20' : 'text-slate-500 bg-slate-100'
                        }`}>
                          {game.category}
                        </span>
                        <span className={`text-[8px] px-1.5 py-0.5 rounded flex items-center gap-0.5 ${
                          currentTheme === 'kinetic' ? 'text-kinetic-rose bg-kinetic-rose/10 border border-kinetic-rose/20' : 'text-indigo-500 bg-indigo-50'
                        }`}>
                          ❤️ {game.hearts}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="flex items-center gap-1 shrink-0">
                    {/* Like heart */}
                    <button
                      onClick={() => handleToggleFavorite(game.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isFav
                          ? (currentTheme === 'kinetic' ? 'text-kinetic-rose bg-kinetic-rose/15' : 'text-rose-500 bg-rose-50')
                          : (currentTheme === 'kinetic' ? 'text-slate-400 hover:text-kinetic-rose hover:bg-kinetic-rose/10' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50')
                      }`}
                    >
                      <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                    </button>

                    {/* Bookmark signet */}
                    <button
                      onClick={() => handleToggleArchive(game.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isArch
                          ? (currentTheme === 'kinetic' ? 'text-kinetic-cyan bg-kinetic-cyan/15 font-bold' : 'text-amber-500 bg-amber-50')
                          : (currentTheme === 'kinetic' ? 'text-slate-400 hover:text-kinetic-cyan hover:bg-kinetic-cyan/10' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50')
                      }`}
                      title="Archiver"
                    >
                      <Bookmark className="w-4 h-4" fill={isArch ? 'currentColor' : 'none'} />
                    </button>

                    {/* Share */}
                    <button
                      onClick={() => handleShareGame(game.title)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        currentTheme === 'kinetic' ? 'text-slate-400 hover:text-kinetic-cyan hover:bg-kinetic-cyan/10' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                      }`}
                      title="Partager"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>

                    {/* Play Button */}
                    <button
                      onClick={() => onSelectGame(game)}
                      className={`ml-1 text-xs font-bold px-3 py-1.5 rounded-xl transition-all shrink-0 active:scale-95 ${
                        currentTheme === 'kinetic'
                          ? 'bg-kinetic-rose hover:bg-kinetic-rose/85 text-white glow-btn-rose shadow-md'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                      }`}
                    >
                      {activeLanguage === 'FR' ? 'Jouer' : 'Play'}
                    </button>
                  </div>
                </motion.div>
              );
            })}

            {filteredGames.length === 0 && (
              <div className={`text-center py-8 rounded-2xl border border-dashed ${
                currentTheme === 'kinetic' ? 'bg-kinetic-dark/40 border-kinetic-rose/20 text-slate-400' : 'bg-white/40 border-slate-200 text-slate-400'
              }`}>
                <p className="text-xs">
                  {activeLanguage === 'FR' ? 'Aucun jeu trouvé pour votre recherche.' : 'No games found for your query.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3-DOTS OPTIONS OVERLAY DRAWER */}
      <AnimatePresence>
        {showMenu && (
          <div className="absolute inset-0 z-30 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMenu(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
            />

            {/* Side Drawer Content */}
            <motion.div
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
              className="relative w-72 h-full bg-white shadow-xl border-l border-slate-100 flex flex-col z-10"
            >
              {/* Drawer Header with tabs */}
              <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0">
                <h3 className="font-bold text-sm text-slate-800">Menu Options</h3>
                <button
                  onClick={() => setShowMenu(false)}
                  className="text-xs text-indigo-600 font-semibold"
                >
                  Fermer
                </button>
              </div>

              {/* Drawer tabs navigation */}
              <div className="flex bg-slate-50 p-1 border-b border-slate-100 shrink-0">
                <button
                  onClick={() => setActiveMenuTab('settings')}
                  className={`flex-1 text-[10px] font-bold py-1.5 rounded ${
                    activeMenuTab === 'settings' ? 'bg-white shadow-xs text-indigo-600' : 'text-slate-500'
                  }`}
                >
                  Thèmes
                </button>
                <button
                  onClick={() => setActiveMenuTab('wallpaper')}
                  className={`flex-1 text-[10px] font-bold py-1.5 rounded ${
                    activeMenuTab === 'wallpaper' ? 'bg-white shadow-xs text-indigo-600' : 'text-slate-500'
                  }`}
                >
                  Fond
                </button>
                <button
                  onClick={() => setActiveMenuTab('archive')}
                  className={`flex-1 text-[10px] font-bold py-1.5 rounded ${
                    activeMenuTab === 'archive' ? 'bg-white shadow-xs text-indigo-600' : 'text-slate-500'
                  }`}
                >
                  🔖 Archivé
                </button>
                <button
                  onClick={() => setActiveMenuTab('feedback')}
                  className={`flex-1 text-[10px] font-bold py-1.5 rounded ${
                    activeMenuTab === 'feedback' ? 'bg-white shadow-xs text-indigo-600' : 'text-slate-500'
                  }`}
                >
                  💡 Avis
                </button>
              </div>

              {/* Drawer Body content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {activeMenuTab === 'settings' && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-600 mb-2.5">Thèmes de l'application</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'kinetic', label: '⚡ Kinetic Pulse', bg: 'bg-[#161021] text-white border-pink-500 shadow-[0_0_10px_rgba(255,0,122,0.3)] font-bold' },
                          { id: 'clair', label: '☀️ Clair', bg: 'bg-white text-slate-800 border-slate-200' },
                          { id: 'sombre', label: '🌙 Sombre', bg: 'bg-slate-800 text-white border-slate-700' },
                          { id: 'amour', label: '💖 Amour', bg: 'bg-rose-50 text-rose-600 border-rose-200' },
                          { id: 'joyeux', label: '🍊 Joyeux', bg: 'bg-amber-50 text-amber-600 border-amber-200' },
                        ].map((t) => (
                          <button
                            key={t.id}
                            onClick={() => setTheme(t.id as ThemeType)}
                            className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all ${t.bg} ${
                              currentTheme === t.id ? 'ring-2 ring-pink-500 scale-102 font-bold' : 'opacity-85'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <h4 className="text-xs font-bold text-slate-600 mb-2">Langue</h4>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setActiveLanguage('FR')}
                          className={`flex-1 py-1.5 text-xs font-bold rounded-lg border ${
                            activeLanguage === 'FR' ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'border-slate-200 text-slate-600'
                          }`}
                        >
                          🇫🇷 Français
                        </button>
                        <button
                          onClick={() => setActiveLanguage('EN')}
                          className={`flex-1 py-1.5 text-xs font-bold rounded-lg border ${
                            activeLanguage === 'EN' ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'border-slate-200 text-slate-600'
                          }`}
                        >
                          🇺🇸 English
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeMenuTab === 'wallpaper' && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-600 mb-2">Choisir un fond d'écran</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {WALLPAPER_PRESETS.map((wp, i) => (
                        <button
                          key={wp}
                          onClick={() => setBackgroundWallpaper(wp)}
                          className={`h-12 rounded-lg border border-slate-200 relative overflow-hidden transition-all ${
                            wp === 'custom-stars' ? 'bg-indigo-950 text-yellow-300' : wp
                          } ${backgroundWallpaper === wp ? 'ring-2 ring-indigo-500' : ''}`}
                        >
                          <span className="text-[10px] font-mono block text-center mt-3">
                            {wp === 'custom-stars' ? '✨ Espace' : `Style ${i + 1}`}
                          </span>
                          {backgroundWallpaper === wp && (
                            <div className="absolute right-1 top-1 bg-indigo-600 text-white p-0.5 rounded-full">
                              <Check className="w-2 h-2" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <h4 className="text-xs font-bold text-slate-600 mb-2">Importer depuis la galerie</h4>
                      <label className="flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-xl p-4 cursor-pointer hover:bg-slate-50 transition-colors">
                        <Image className="w-6 h-6 text-slate-400 mb-1" />
                        <span className="text-[10px] text-indigo-600 font-semibold underline">Sélectionner une image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleCustomWallpaperUpload}
                          className="hidden"
                        />
                      </label>
                      {customWallpaper && (
                        <p className="text-[9px] text-green-600 text-center mt-1.5 font-medium">✓ Image personnalisée importée</p>
                      )}
                    </div>
                  </div>
                )}

                {activeMenuTab === 'archive' && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-600 mb-2">Vos jeux archivés 🔖</h4>
                    {archivedGameIds.length === 0 ? (
                      <p className="text-xs text-slate-400 py-4 text-center">Aucun jeu archivé pour le moment.</p>
                    ) : (
                      games
                        .filter(g => archivedGameIds.includes(g.id))
                        .map(g => (
                          <div
                            key={g.id}
                            className="p-2 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between gap-2"
                          >
                            <span className="text-xs font-bold truncate">{g.title}</span>
                            <div className="flex gap-1">
                              <button
                                onClick={() => onSelectGame(g)}
                                className="text-[10px] text-indigo-600 bg-white border border-indigo-100 px-2 py-0.5 rounded-md font-bold"
                              >
                                Jouer
                              </button>
                              <button
                                onClick={() => handleToggleArchive(g.id)}
                                className="text-[10px] text-red-500"
                              >
                                Retirer
                              </button>
                            </div>
                          </div>
                        ))
                    )}
                  </div>
                )}

                {activeMenuTab === 'feedback' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-600 mb-1">Donnez votre avis ⭐</h4>
                    <p className="text-[10px] text-slate-400">
                      Vos retours vont directement à l'administrateur de l'application.
                    </p>

                    <form onSubmit={handleSendFeedback} className="space-y-3 pt-1">
                      <div>
                        <label className="text-[10px] text-slate-500 font-semibold block mb-1">Note (1 à 5)</label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setFeedbackRating(num)}
                              className="p-1 text-lg transition-transform active:scale-125"
                            >
                              ⭐
                            </button>
                          ))}
                          <span className="text-xs font-bold ml-1.5 mt-1.5 text-amber-500">({feedbackRating}/5)</span>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-500 font-semibold block mb-1">Message d'avis</label>
                        <textarea
                          placeholder="Écrivez votre avis ici..."
                          required
                          value={feedbackText}
                          onChange={(e) => setFeedbackText(e.target.value)}
                          className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none min-h-[80px]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded-xl transition-all"
                      >
                        Envoyer l'avis
                      </button>
                    </form>

                    {feedbackStatus === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-2 bg-green-50 text-green-600 text-[10px] rounded-lg text-center font-medium"
                      >
                        ✓ Avis transmis avec succès ! Merci.
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
