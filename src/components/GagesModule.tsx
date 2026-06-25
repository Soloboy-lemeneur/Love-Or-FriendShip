/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, FriendSuggestion } from '../types';
import { Award, Flame, Send, CheckCircle2, UserPlus, Zap, Trash2, HelpCircle, Trophy, Plus, Check } from 'lucide-react';
import AvatarRenderer from './AvatarRenderer';

interface Dare {
  id: string;
  title: string;
  description: string;
  points: number;
  category: 'Solo' | 'Duo' | 'Fun';
  sender?: { name: string; avatar: string };
  isCompleted: boolean;
  gameId?: string; // Optional link to games
}

interface GagesModuleProps {
  currentUser: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  suggestions: FriendSuggestion[];
  onClose: () => void;
}

const PREMADE_DARES = [
  "Faire le test de compatibilité Love Or Friendship avec un compagnon ou ami 💖",
  "Obtenir plus de 75% d'affinité sur le test Love Or Friendship 💖",
  "Faire une partie parfaite de Tic-Tac-Toe Arena ⚔️",
  "Finir le Memory Match Master en moins de 15 coups 🧠",
  "Obtenir un score parfait (100%) sur le Quiz Challenge 💡",
  "Survivre plus de 30 secondes dans Snake Survival Classic 🐍",
  "Envoyer un message rigolo à un ami dans les chats 💬",
  "Rédiger un avis constructif pour l'administrateur de l'application 💡",
  "Faire 10 pompes ou 10 squats en vrai devant ton écran ! 💪",
  "Chanter le refrain de ta chanson préférée à haute voix ! 🎤",
  "Raconter une blague hyper nulle dans ton prochain message 🤪"
];

export default function GagesModule({
  currentUser,
  onUpdateProfile,
  suggestions,
  onClose,
}: GagesModuleProps) {
  const [activeTab, setActiveTab] = useState<'solo' | 'friends' | 'launch'>('solo');
  const [dares, setDares] = useState<Dare[]>(() => {
    const saved = localStorage.getItem(`dares_${currentUser.id}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return [
      {
        id: 'dare-1',
        title: 'Premiers Pas de l\'Arène',
        description: 'Finir une partie de Tic-Tac-Toe Arena contre l\'IA (Peu importe le résultat !)',
        points: 10,
        category: 'Solo',
        isCompleted: false,
        gameId: 'tic-tac-toe'
      },
      {
        id: 'dare-2',
        title: 'Mémoire d\'Éléphant',
        description: 'Trouver toutes les paires du Memory Match Master en moins de 25 coups !',
        points: 15,
        category: 'Solo',
        isCompleted: false,
        gameId: 'memory-match'
      },
      {
        id: 'dare-3',
        title: 'Survie du Reptile',
        description: 'Survivre plus de 20 secondes dans Snake Survival Classic sans toucher les murs !',
        points: 20,
        category: 'Solo',
        isCompleted: false,
        gameId: 'snake-survival'
      },
      {
        id: 'dare-4',
        title: 'Gage de Komlan',
        description: 'Envoyer "salut cvt" dans votre conversation avec @K. komlan.',
        points: 25,
        category: 'Duo',
        sender: { name: 'K. komlan', avatar: '🐶' },
        isCompleted: false,
      },
      {
        id: 'dare-5',
        title: 'Gage de Jean-Pierre',
        description: 'Le défi suprême : Obtenir au moins 3/4 au Quiz Challenge Trivia.',
        points: 30,
        category: 'Duo',
        sender: { name: 'J=P-D', avatar: '🧙‍♂️' },
        isCompleted: false,
        gameId: 'quiz-challenge'
      },
      {
        id: 'dare-6',
        title: 'Défi Physique Fun',
        description: 'Tenir en équilibre sur un pied pendant 45 secondes d\'affilée !',
        points: 10,
        category: 'Fun',
        isCompleted: false,
      }
    ];
  });

  // Custom Dare Creator state
  const [targetFriend, setTargetFriend] = useState(suggestions[0]?.pseudoName || '');
  const [customDareText, setCustomDareText] = useState('');
  const [customDarePoints, setCustomDarePoints] = useState(15);
  const [customDareCategory, setCustomDareCategory] = useState<'Solo' | 'Duo' | 'Fun'>('Fun');
  const [notification, setNotification] = useState<string | null>(null);

  // Stats
  const completedCount = dares.filter(d => d.isCompleted).length;

  useEffect(() => {
    localStorage.setItem(`dares_${currentUser.id}`, JSON.stringify(dares));
  }, [dares, currentUser.id]);

  // Dynamic sound generator via Web Audio API
  const playVictorySound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Retro success arpeggio
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        
        gainNode.gain.setValueAtTime(0.15, start);
        gainNode.gain.exponentialRampToValueAtTime(0.01, start + duration);
        
        osc.start(start);
        osc.stop(start + duration);
      };

      const now = audioCtx.currentTime;
      playTone(523.25, now, 0.15); // C5
      playTone(659.25, now + 0.12, 0.15); // E5
      playTone(783.99, now + 0.24, 0.15); // G5
      playTone(1046.50, now + 0.36, 0.3); // C6
    } catch (e) {
      console.log('Web Audio API not supported or blocked by browser');
    }
  };

  const handleCompleteDare = (dareId: string) => {
    const dare = dares.find(d => d.id === dareId);
    if (!dare || dare.isCompleted) return;

    // Play retro arcade reward sound
    playVictorySound();

    // Set as completed
    setDares(prev =>
      prev.map(d => (d.id === dareId ? { ...d, isCompleted: true } : d))
    );

    // Update globally in profile
    const currentCompleted = currentUser.completedDaresCount || 0;
    const updatedUser: UserProfile = {
      ...currentUser,
      completedDaresCount: currentCompleted + 1,
    };
    onUpdateProfile(updatedUser);

    setNotification(`Félicitations ! Défi relevé avec brio : "${dare.title}" (+${dare.points} pts)`);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleLaunchDare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDareText.trim() || !targetFriend) return;

    // Simulate sending challenge to target friend
    playVictorySound();
    setNotification(`Votre défi de ${customDarePoints} pts a bien été envoyé à @${targetFriend} ! 🚀`);
    
    // Clear form
    setCustomDareText('');
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddRandomDare = () => {
    const randomIndex = Math.floor(Math.random() * PREMADE_DARES.length);
    const chosenText = PREMADE_DARES[randomIndex];

    // Avoid duplicate title if already exists
    if (dares.some(d => d.title === chosenText)) {
      setNotification("Vous avez déjà ce défi dans votre liste !");
      setTimeout(() => setNotification(null), 2000);
      return;
    }

    const newDare: Dare = {
      id: `dare-custom-${Date.now()}`,
      title: chosenText.split(' ').slice(0, 3).join(' '),
      description: chosenText,
      points: 10 + Math.floor(Math.random() * 4) * 5,
      category: 'Fun',
      isCompleted: false,
    };

    setDares([newDare, ...dares]);
    setNotification("Nouveau défi fun ajouté à votre liste solo ! ⚡");
    setTimeout(() => setNotification(null), 2500);
  };

  const handleDeleteDare = (dareId: string) => {
    setDares(prev => prev.filter(d => d.id !== dareId));
  };

  const currentCompletedCount = currentUser.completedDaresCount || 0;

  return (
    <div className="absolute inset-0 bg-neutral-950 text-slate-100 z-40 flex flex-col p-4 overflow-hidden select-none">
      {/* HEADER BAR */}
      <header className="flex items-center justify-between pb-3.5 border-b border-neutral-900 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.4)]">
            <Award className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-extrabold text-sm tracking-tight text-white uppercase italic">Système de Gages 💥</h2>
            <p className="text-[10px] text-neutral-400">Relevez des défis & défiez vos amis</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white text-[11px] font-bold px-3.5 py-2 rounded-xl transition-all"
        >
          Retour
        </button>
      </header>

      {/* DASHBOARD STATS */}
      <div className="grid grid-cols-2 gap-3.5 my-3.5 shrink-0">
        <div className="bg-neutral-900/60 p-3 rounded-2xl border border-neutral-800 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider block">Gages terminés</span>
            <span className="text-xl font-black font-mono text-indigo-400">{currentCompletedCount}</span>
          </div>
          <Flame className="w-6 h-6 text-indigo-400 animate-pulse" />
        </div>
        <div className="bg-neutral-900/60 p-3 rounded-2xl border border-neutral-800 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider block">Défis restants</span>
            <span className="text-xl font-black font-mono text-amber-400">
              {dares.filter(d => !d.isCompleted).length}
            </span>
          </div>
          <Zap className="w-6 h-6 text-amber-400" />
        </div>
      </div>

      {/* TABS */}
      <div className="flex bg-neutral-900/80 p-1 rounded-xl border border-neutral-800 shrink-0 mb-3.5">
        <button
          onClick={() => setActiveTab('solo')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
            activeTab === 'solo' ? 'bg-indigo-600 text-white shadow-md' : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          🎯 Défis Solo ({dares.filter(d => d.category !== 'Duo').length})
        </button>
        <button
          onClick={() => setActiveTab('friends')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
            activeTab === 'friends' ? 'bg-indigo-600 text-white shadow-md' : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          👥 Défis d'Amis ({dares.filter(d => d.category === 'Duo').length})
        </button>
        <button
          onClick={() => setActiveTab('launch')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
            activeTab === 'launch' ? 'bg-indigo-600 text-white shadow-md' : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          🚀 Lancer un Gage
        </button>
      </div>

      {/* NOTIFICATION TOAST */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            className="mb-3 p-3 bg-indigo-900/80 border border-indigo-500/30 rounded-xl text-center text-xs font-semibold text-indigo-100 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]"
          >
            <Trophy className="w-4 h-4 text-yellow-400 shrink-0 animate-bounce" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TAB CONTENT PANEL */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-3 pb-4">
        {/* TAB 1: SOLO CHALLENGES */}
        {activeTab === 'solo' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Vos missions quotidiennes</span>
              <button
                onClick={handleAddRandomDare}
                className="bg-indigo-600/20 hover:bg-indigo-600/35 border border-indigo-500/20 text-indigo-300 text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1.5 transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Générer un gage
              </button>
            </div>

            {dares
              .filter(d => d.category !== 'Duo')
              .map(dare => (
                <div
                  key={dare.id}
                  className={`p-3.5 rounded-2xl border transition-all relative overflow-hidden flex flex-col justify-between gap-2.5 ${
                    dare.isCompleted
                      ? 'bg-neutral-900/30 border-neutral-800/40 opacity-60'
                      : 'bg-neutral-900 border-neutral-800 hover:border-indigo-500/20'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ${
                        dare.category === 'Solo' ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/10' : 'bg-pink-500/10 text-pink-300 border border-pink-500/10'
                      }`}>
                        {dare.category}
                      </span>
                      <h4 className={`font-bold text-xs mt-1.5 ${dare.isCompleted ? 'line-through text-neutral-500' : 'text-white'}`}>
                        {dare.title}
                      </h4>
                    </div>

                    <div className="bg-indigo-950 border border-indigo-500/20 px-2 py-0.5 rounded-lg text-[10px] font-black font-mono text-indigo-400 shrink-0">
                      +{dare.points} pts
                    </div>
                  </div>

                  <p className="text-[11px] text-neutral-400 leading-relaxed italic">
                    "{dare.description}"
                  </p>

                  <div className="flex items-center justify-between pt-1 border-t border-neutral-950 mt-1">
                    <span className="text-[9px] text-neutral-500">
                      {dare.gameId ? '🎮 Jeu associé' : '✨ Solo / Fun'}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleDeleteDare(dare.id)}
                        className="p-1.5 hover:bg-neutral-800 text-neutral-500 hover:text-rose-400 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      {!dare.isCompleted ? (
                        <button
                          onClick={() => handleCompleteDare(dare.id)}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Terminé !
                        </button>
                      ) : (
                        <span className="text-green-400 text-[10px] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Relevé
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

            {dares.filter(d => d.category !== 'Duo').length === 0 && (
              <p className="text-xs text-neutral-500 text-center py-8 border border-dashed border-neutral-800 rounded-2xl">
                Aucun défi solo actif. Générez-en un !
              </p>
            )}
          </div>
        )}

        {/* TAB 2: FRIEND CHALLENGES */}
        {activeTab === 'friends' && (
          <div className="space-y-2.5">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">
              Gages lancés par vos amis
            </span>

            {dares
              .filter(d => d.category === 'Duo')
              .map(dare => (
                <div
                  key={dare.id}
                  className={`p-3.5 rounded-2xl border transition-all relative overflow-hidden flex flex-col justify-between gap-2.5 ${
                    dare.isCompleted
                      ? 'bg-neutral-900/30 border-neutral-800/40 opacity-60'
                      : 'bg-neutral-900 border-neutral-800 hover:border-indigo-500/20'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <AvatarRenderer
                        avatarString={dare.sender?.avatar || '🦁'}
                        size="xs"
                        mode="head"
                        className="w-8 h-8 rounded-lg"
                      />
                      <div>
                        <span className="text-[9px] text-indigo-400 font-bold block">@{dare.sender?.name || 'Inconnu'}</span>
                        <h4 className={`font-bold text-xs mt-0.5 ${dare.isCompleted ? 'line-through text-neutral-500' : 'text-white'}`}>
                          {dare.title}
                        </h4>
                      </div>
                    </div>

                    <div className="bg-indigo-950 border border-indigo-500/20 px-2 py-0.5 rounded-lg text-[10px] font-black font-mono text-indigo-400 shrink-0">
                      +{dare.points} pts
                    </div>
                  </div>

                  <p className="text-[11px] text-neutral-400 leading-relaxed italic bg-neutral-950/40 p-2.5 rounded-xl border border-neutral-800/40">
                    "{dare.description}"
                  </p>

                  <div className="flex items-center justify-between pt-1 border-t border-neutral-950 mt-1">
                    <span className="text-[9px] text-neutral-500">
                      Duo / Défi Réception
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleDeleteDare(dare.id)}
                        className="p-1.5 hover:bg-neutral-800 text-neutral-500 hover:text-rose-400 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      {!dare.isCompleted ? (
                        <button
                          onClick={() => handleCompleteDare(dare.id)}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Valider
                        </button>
                      ) : (
                        <span className="text-green-400 text-[10px] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Relevé
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}

            {dares.filter(d => d.category === 'Duo').length === 0 && (
              <p className="text-xs text-neutral-500 text-center py-8 border border-dashed border-neutral-800 rounded-2xl">
                Aucun défi reçu d'un ami pour le moment.
              </p>
            )}
          </div>
        )}

        {/* TAB 3: LAUNCH CHALLENGES FORM */}
        {activeTab === 'launch' && (
          <form onSubmit={handleLaunchDare} className="space-y-4 bg-neutral-900 p-4 rounded-2xl border border-neutral-800">
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
              Défiez la communauté en direct !
            </span>

            <div>
              <label className="text-[10px] text-neutral-400 font-semibold block mb-1.5">Sélectionner un ami</label>
              <select
                value={targetFriend}
                onChange={(e) => setTargetFriend(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs outline-none focus:border-indigo-400 text-slate-200"
              >
                {suggestions.map(s => (
                  <option key={s.id} value={s.pseudoName}>
                    @{s.pseudoName} ({s.bio.slice(0, 25)}...)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] text-neutral-400 font-semibold block mb-1.5">Intitulé du gage / défi</label>
              <textarea
                value={customDareText}
                onChange={(e) => setCustomDareText(e.target.value)}
                placeholder="Exemple: Gagner une partie de Memory match en moins de 10 secondes ou m'envoyer un secret sur Komlan."
                className="w-full p-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs outline-none focus:border-indigo-400 min-h-[80px] text-slate-200"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="text-[10px] text-neutral-400 font-semibold block mb-1.5">Récompense (points)</label>
                <select
                  value={customDarePoints}
                  onChange={(e) => setCustomDarePoints(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs outline-none focus:border-indigo-400 text-slate-200"
                >
                  <option value={10}>10 points (Facile)</option>
                  <option value={15}>15 points (Moyen)</option>
                  <option value={25}>25 points (Difficile)</option>
                  <option value={50}>50 points (Légendaire 💥)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 font-semibold block mb-1.5">Catégorie</label>
                <select
                  value={customDareCategory}
                  onChange={(e) => setCustomDareCategory(e.target.value as any)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs outline-none focus:border-indigo-400 text-slate-200"
                >
                  <option value="Fun">Fun / Défi</option>
                  <option value="Duo">Duo / Chat</option>
                  <option value="Solo">Solo / Exercice</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] mt-2"
            >
              <Send className="w-4 h-4" />
              Lancer le gage à @{targetFriend} !
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
