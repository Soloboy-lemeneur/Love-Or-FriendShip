/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import { Game } from '../types';
import { PARTY_GAMES_LIST } from '../data/partyGamesData';
import PartyGamesPack from './PartyGamesPack';
import { Play, Users, Cpu, ArrowLeft, Trophy, RefreshCw, Volume2, Shield, Share2, CornerDownRight, Check, ArrowRight, Heart, Sparkles, HelpCircle, Info, MessageSquare } from 'lucide-react';

const COMPUTER_DARES = [
  "Robotique : Parlez comme un robot pendant les 3 prochains tours ! 🤖",
  "Pénalité CPU : Si l'ordinateur marque un point ou gagne, vous devez faire 10 squats/abdos ! 🏋️",
  "Rire mécanique : Riez de manière saccadée/diabolique à chaque coup de l'ordinateur ! 😈",
  "Bip Boop : Dites 'Bip Boop' à haute voix à chaque fois que vous touchez l'écran ! ⚡",
  "L'œil du Cyborg : Regardez l'écran sans cligner des yeux pendant 30 secondes ! 👁️",
  "Surchauffe : Imitez le bruit d'un ordinateur en surchauffe pendant 10 secondes. 💨",
  "Calculateur fou : Calculez 15 x 15 de tête et annoncez le résultat le plus vite possible ! 🧠",
  "Gage physique : Faites la planche (gainage) pendant que l'ordinateur joue ses 2 prochains coups ! 💪",
  "Flatterie IA : Complimentez l'ordinateur à haute voix : 'O grand ordinateur, vous êtes le plus fort !' 🙇",
  "Bug Système : Restez totalement immobile (comme figé par un bug) pendant 15 secondes. 📳",
  "Refroidissement : Buvez une gorgée de boisson pour refroidir vos circuits humains ! 🥤",
  "Bras articulé : Faites tous vos mouvements de bras de manière mécanique et robotique. 🦾",
  "Connexion perdue : Chantez une strophe de votre chanson favorite sans prononcer les voyelles ! 🎤",
  "Mode Veille : Fermez les yeux pendant 10 secondes pendant que l'ordinateur réfléchit ! 💤"
];

interface GamesCenterProps {
  currentUser: any;
  game: Game;
  onClose: () => void;
  onNavigateToTab?: (tab: string) => void;
}

export default function GamesCenter({ currentUser, game, onClose, onNavigateToTab }: GamesCenterProps) {
  const partyGameDetail = PARTY_GAMES_LIST.find((pg) => pg.id === game.id);

  // Setup steps: 'mode-select' | 'offline-config' | 'online-config' | 'playing'
  const [setupStep, setSetupStep] = useState<'mode-select' | 'offline-config' | 'online-config' | 'playing'>('mode-select');
  const [isOnline, setIsOnline] = useState(false);

  // Offline settings
  const [vsPC, setVsPC] = useState(true);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [playersList, setPlayersList] = useState<string[]>([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [startingPlayer, setStartingPlayer] = useState<string>('');

  const [showRulesModal, setShowRulesModal] = useState(false);
  const [activeComputerDare, setActiveComputerDare] = useState<string>('');

  // Online settings
  const [onlineLobbyPlayers, setOnlineLobbyPlayers] = useState<string[]>([]);
  const [shareAnimationActive, setShareAnimationActive] = useState(false);

  // Real-time Chat for online games
  const [showGameChat, setShowGameChat] = useState(false);
  const [showExitConfirmModal, setShowExitConfirmModal] = useState(false);
  const [gameChatMessages, setGameChatMessages] = useState<{ sender: string; text: string; time: string }[]>([
    { sender: 'System', text: 'Bienvenue dans le chat de partie ! Échangez en direct.', time: 'En cours' },
    { sender: 'J=P-D', text: 'Salut ! Prêt à perdre ? 😉', time: '12:00' },
    { sender: 'Komlan', text: 'Bonne chance à tous ! 🔥', time: '12:01' }
  ]);
  const [newGameChatMessage, setNewGameChatMessage] = useState('');

  const handleSendGameChatMessage = () => {
    if (!newGameChatMessage.trim()) return;
    const userMsg = {
      sender: currentUser?.pseudoName || 'Moi',
      text: newGameChatMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setGameChatMessages(prev => [...prev, userMsg]);
    setNewGameChatMessage('');

    // Trigger funny reactive message from other players
    setTimeout(() => {
      const responses = [
        "Joli coup, mais ça ne suffira pas ! 😎",
        "Mdr, bien dit ! Mais reste concentré.",
        "Aïe ! 😂 On verra qui rira à la fin.",
        "Haha, pas de pitié !",
        "Je prépare déjà mon gage de revanche !",
        "Incroyable de voir un tel niveau de jeu 😮",
        "Oula, la tension monte d'un cran !"
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const randomSender = ['J=P-D', 'Komlan', 'Amélie'][Math.floor(Math.random() * 3)];
      setGameChatMessages(prev => [...prev, {
        sender: randomSender,
        text: randomResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  // Setup initial offline parameters
  useEffect(() => {
    if (currentUser) {
      setPlayersList([currentUser.pseudoName]);
    }
  }, [currentUser]);

  const handleAddPlayer = () => {
    if (!newPlayerName.trim()) return;
    if (playersList.includes(newPlayerName.trim())) {
      alert('Ce joueur est déjà dans la liste !');
      return;
    }
    setPlayersList([...playersList, newPlayerName.trim()]);
    setNewPlayerName('');
  };

  const handleStartGame = () => {
    // Determine starting player randomly
    if (vsPC) {
      const beginner = Math.random() > 0.5 ? currentUser?.pseudoName || 'Joueur' : 'Ordinateur';
      setStartingPlayer(beginner);
      setActiveComputerDare(COMPUTER_DARES[Math.floor(Math.random() * COMPUTER_DARES.length)]);
    } else {
      const beginner = playersList[Math.floor(Math.random() * playersList.length)];
      setStartingPlayer(beginner);
    }
    setSetupStep('playing');
  };

  const handleShareOnWhatsApp = () => {
    const link = `${window.location.origin}/?lobbyId=${Date.now()}&host=${currentUser?.pseudoName}`;
    navigator.clipboard.writeText(link);
    setShareAnimationActive(true);
    setTimeout(() => setShareAnimationActive(false), 2500);

    // Simulate other player joining after 3.5 seconds!
    setOnlineLobbyPlayers([currentUser?.pseudoName || 'Moi']);
    setTimeout(() => {
      setOnlineLobbyPlayers([currentUser?.pseudoName || 'Moi', 'J=P-D']);
    }, 3500);
  };

  return (
    <div className="absolute inset-0 bg-slate-900/95 text-white z-40 flex flex-col p-4 overflow-y-auto select-none">
      {/* HEADER ROW */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <button
          onClick={() => {
            if (isOnline && setupStep === 'playing') {
              setShowExitConfirmModal(true);
            } else {
              onClose();
            }
          }}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Quitter
        </button>

        {setupStep !== 'mode-select' && (
          <button
            onClick={() => setShowRulesModal(true)}
            className="flex items-center gap-1 bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 font-bold text-[10px] px-2.5 py-1.5 rounded-xl border border-indigo-500/20 uppercase transition-all"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Consignes 📖
          </button>
        )}

        <span className="text-xs font-bold text-slate-500 font-mono">Jeux Mobile MVP</span>
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: CHOOSE ONLINE OR OFFLINE MODE */}
        {setupStep === 'mode-select' && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex-1 flex flex-col justify-center items-center space-y-6 max-w-sm mx-auto"
          >
            <div className="text-center">
              <span className="text-5xl block mb-3 animate-bounce">{game.logo}</span>
              <h2 className="text-2xl font-bold tracking-tight mb-1">{game.title}</h2>
              <p className="text-xs text-slate-400 px-4">{game.description}</p>
            </div>

            <div className="w-full space-y-3.5 pt-4">
              {/* Hors ligne Button */}
              <button
                onClick={() => {
                  setIsOnline(false);
                  setSetupStep('offline-config');
                }}
                className="w-full bg-white text-slate-900 hover:bg-slate-100 p-4 rounded-2xl font-bold flex items-center justify-between transition-all group active:scale-98"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-black">Jouer hors ligne</span>
                    <span className="text-[10px] text-slate-500 font-normal">Contre l'ordinateur ou en local</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* En ligne Button */}
              <button
                onClick={() => {
                  setIsOnline(true);
                  setSetupStep('online-config');
                }}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-2xl font-bold flex items-center justify-between transition-all group active:scale-98"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-500 text-white rounded-xl">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-black">Jouer en ligne</span>
                    <span className="text-[10px] text-indigo-200 font-normal">Affrontez vos amis en temps réel</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/60 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: OFFLINE GAME CONFIGURATION */}
        {setupStep === 'offline-config' && (
          <motion.div
            key="offline-config"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between max-w-sm mx-auto w-full"
          >
            <div className="space-y-5">
              <div className="text-center pt-2">
                <h3 className="text-lg font-bold">Configuration Hors Ligne</h3>
                <p className="text-[10px] text-slate-400">Préparez vos paramètres de jeu local</p>
              </div>

              {/* Opponent switch */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Mode de jeu</span>
                <div className="grid grid-cols-2 gap-2 bg-slate-800 p-1 rounded-xl">
                  <button
                    onClick={() => setVsPC(true)}
                    className={`py-2 text-xs font-bold rounded-lg transition-all ${
                      vsPC ? 'bg-indigo-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    Avec l'ordinateur
                  </button>
                  <button
                    onClick={() => setVsPC(false)}
                    className={`py-2 text-xs font-bold rounded-lg transition-all ${
                      !vsPC ? 'bg-indigo-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    Entre plusieurs perso
                  </button>
                </div>
              </div>

              {/* Difficulty slider */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Difficulté</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {['easy', 'medium', 'hard'].map((d) => (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d as any)}
                      className={`py-1.5 rounded-lg text-xs font-bold capitalize border transition-all ${
                        difficulty === d
                          ? 'bg-amber-500 border-amber-500 text-slate-950'
                          : 'border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {d === 'easy' ? 'Facile' : d === 'medium' ? 'Moyen' : 'Difficile'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Multi players names collector (if NOT vsPC) */}
              {!vsPC && (
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                    Liste des joueurs ({playersList.length})
                  </span>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Nom du joueur..."
                      value={newPlayerName}
                      onChange={(e) => setNewPlayerName(e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs outline-none"
                    />
                    <button
                      onClick={handleAddPlayer}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl"
                    >
                      Ajouter
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {playersList.map((p, idx) => (
                      <span
                        key={p}
                        className="bg-slate-800 text-slate-200 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-slate-700 flex items-center gap-1.5"
                      >
                        {p}
                        {idx > 0 && (
                          <button
                            onClick={() => setPlayersList(playersList.filter((item) => item !== p))}
                            className="text-red-400 font-extrabold hover:text-red-500 ml-1"
                          >
                            ×
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleStartGame}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl mt-6 transition-all text-xs"
            >
              Suivant (Lancer le jeu)
            </button>
          </motion.div>
        )}

        {/* STEP 3: ONLINE LOBBY CONFIGURATION */}
        {setupStep === 'online-config' && (
          <motion.div
            key="online-config"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-between max-w-sm mx-auto w-full"
          >
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-bold">Multijoueur En Ligne</h3>
                <p className="text-[10px] text-slate-400">Invitez vos amis et créez un salon</p>
              </div>

              {/* Share invitation */}
              <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700/50 space-y-3.5">
                <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block text-center">
                  Partager l'invitation
                </span>
                <p className="text-[10px] text-slate-300 text-center leading-relaxed">
                  Générez un lien d'invitation à envoyer à vos proches (WhatsApp, etc.) pour qu'ils rejoignent directement votre partie.
                </p>

                <button
                  onClick={handleShareOnWhatsApp}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all active:scale-95"
                >
                  <Share2 className="w-4 h-4" />
                  Générer & Copier le lien
                </button>

                {shareAnimationActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-2 bg-green-500/10 text-green-400 text-[9px] rounded-lg text-center font-bold"
                  >
                    ✓ Lien WhatsApp copié dans le presse-papier !
                  </motion.div>
                )}
              </div>

              {/* Lobby connected players list */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                  Joueurs connectés au salon ({onlineLobbyPlayers.length}/4)
                </span>
                <div className="space-y-1.5">
                  {onlineLobbyPlayers.map((player) => (
                    <div
                      key={player}
                      className="bg-slate-800 p-2.5 rounded-xl border border-slate-700 flex items-center justify-between text-xs"
                    >
                      <span className="font-bold">@{player}</span>
                      <span className="text-[10px] text-green-400 font-mono animate-pulse font-semibold">● Prêt</span>
                    </div>
                  ))}

                  {onlineLobbyPlayers.length === 0 && (
                    <div className="text-center py-6 bg-slate-800/40 rounded-xl border border-dashed border-slate-700">
                      <p className="text-[10px] text-slate-500 animate-pulse">En attente d'autres joueurs...</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                if (onlineLobbyPlayers.length < 2) {
                  // If playing solo in online mode, auto-fill with computer to keep game playable!
                  setOnlineLobbyPlayers([currentUser?.pseudoName || 'Moi', 'J=P-D']);
                }
                setVsPC(false);
                setPlayersList(onlineLobbyPlayers.length >= 2 ? onlineLobbyPlayers : [currentUser?.pseudoName || 'Moi', 'J=P-D']);
                setStartingPlayer(currentUser?.pseudoName || 'Moi');
                setSetupStep('playing');
              }}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl mt-6 text-xs transition-all"
            >
              Lancer la partie multijoueur 🚀
            </button>
          </motion.div>
        )}

        {/* STEP 4: INTERACTIVE GAME RENDERING */}
        {setupStep === 'playing' && (
          <motion.div
            key="game-room"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col h-full overflow-hidden"
          >
            {/* Scrollable Game Window */}
            <div className="flex-1 overflow-y-auto pb-4">
              {game.id === 'love-friendship' && (
                <LoveFriendshipGame
                  currentUser={currentUser}
                  vsPC={vsPC}
                  playersList={vsPC ? [currentUser?.pseudoName || 'Moi', 'Compagnon IA 🤖'] : playersList}
                />
              )}

              {game.id === 'tic-tac-toe' && (
                <TicTacToeGame
                  currentUser={currentUser}
                  vsPC={vsPC}
                  difficulty={difficulty}
                  playersList={vsPC ? [currentUser?.pseudoName || 'Moi', 'Ordinateur'] : playersList}
                  startingPlayer={startingPlayer}
                />
              )}

              {game.id === 'memory-match' && (
                <MemoryGame
                  vsPC={vsPC}
                  difficulty={difficulty}
                  playersList={vsPC ? [currentUser?.pseudoName || 'Moi', 'Ordinateur'] : playersList}
                  startingPlayer={startingPlayer}
                />
              )}

              {game.id === 'quiz-challenge' && (
                <QuizGame
                  vsPC={vsPC}
                  difficulty={difficulty}
                  playersList={vsPC ? [currentUser?.pseudoName || 'Moi', 'Ordinateur'] : playersList}
                  startingPlayer={startingPlayer}
                />
              )}

              {game.id === 'snake-survival' && (
                <SnakeGame
                  vsPC={vsPC}
                  playersList={playersList}
                  startingPlayer={startingPlayer}
                />
              )}

              {partyGameDetail && (
                <PartyGamesPack
                  currentUser={currentUser}
                  gameDetail={partyGameDetail}
                  playersList={vsPC ? [currentUser?.pseudoName || 'Moi', 'Compagnon IA 🤖'] : playersList}
                  vsPC={vsPC}
                  onFinished={onClose}
                />
              )}
            </div>

            {/* VS PC AUTOMATED DARES FOR ENDLESS FUN (GAGES HYPER BEAUCOUP) */}
            {vsPC && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mt-2 shrink-0 bg-gradient-to-r from-purple-950/70 to-indigo-950/70 border border-purple-500/30 rounded-2xl p-3 space-y-2.5 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm animate-pulse">🤖</span>
                    <span className="text-[10px] font-black uppercase tracking-wider text-purple-300">Gages IA actifs (Mode VS Ordi)</span>
                  </div>
                  <button
                    onClick={() => {
                      setActiveComputerDare(COMPUTER_DARES[Math.floor(Math.random() * COMPUTER_DARES.length)]);
                    }}
                    className="text-[9px] bg-purple-600/30 hover:bg-purple-600/60 border border-purple-500/30 text-purple-200 font-extrabold px-2 py-1 rounded-md uppercase transition-all flex items-center gap-1 shrink-0"
                  >
                    <RefreshCw className="w-2.5 h-2.5" />
                    Autre Gage !
                  </button>
                </div>

                <div className="bg-slate-950/70 border border-slate-800 p-2.5 rounded-xl">
                  <p className="text-xs text-slate-100 font-medium italic leading-relaxed">
                    "{activeComputerDare || 'Faire une grimace bizarre à chaque coup de l\'IA ! 🤪'}"
                  </p>
                </div>

                <div className="flex justify-between items-center text-[9px] text-slate-400">
                  <span>Relevez le défi pour prouver votre supériorité humaine !</span>
                  <button
                    onClick={() => {
                      const randPoints = 10 + Math.floor(Math.random() * 3) * 5;
                      alert(`✓ Gage validé ! +${randPoints} points de fierté humaine ! 🎉`);
                      setActiveComputerDare(COMPUTER_DARES[Math.floor(Math.random() * COMPUTER_DARES.length)]);
                    }}
                    className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/40 px-2.5 py-1 rounded font-bold uppercase transition-all shrink-0"
                  >
                    Fait ! ✓
                  </button>
                </div>
              </motion.div>
            )}

            {/* FLOATING CHAT BUTTON FOR ONLINE MULTIPLAYER DURING PLAY */}
            {isOnline && (
              <div className="absolute bottom-6 right-6 z-30">
                <button
                  onClick={() => setShowGameChat(true)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold p-3.5 rounded-full shadow-[0_4px_15px_rgba(79,70,229,0.5)] border border-indigo-400/30 flex items-center justify-center relative transition-all hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-slate-900 animate-pulse">
                    {gameChatMessages.length}
                  </span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* IN-GAME REALTIME CHAT DRAWER */}
      <AnimatePresence>
        {isOnline && showGameChat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/80 z-45 flex justify-end animate-none"
          >
            {/* Background click to close */}
            <div className="absolute inset-0" onClick={() => setShowGameChat(false)} />

            <motion.div
              initial={{ x: 320 }}
              animate={{ x: 0 }}
              exit={{ x: 320 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-80 bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl z-50 text-left"
            >
              {/* Header */}
              <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider">Chat de partie</h4>
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{game.title}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowGameChat(false)}
                  className="text-slate-400 hover:text-white font-extrabold text-sm"
                >
                  Fermer ×
                </button>
              </div>

              {/* Chat Messages Log */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {gameChatMessages.map((msg, idx) => {
                  const isMe = msg.sender === (currentUser?.pseudoName || 'Moi');
                  const isSys = msg.sender === 'System';
                  
                  if (isSys) {
                    return (
                      <div key={idx} className="text-center">
                        <span className="inline-block bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[9px] font-semibold px-2.5 py-0.5 rounded-full uppercase">
                          {msg.text}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                      <span className="text-[9px] text-slate-400 font-bold mb-0.5">@{msg.sender}</span>
                      <div className={`max-w-[85%] rounded-2xl p-2.5 text-xs ${isMe ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700/50'}`}>
                        <p>{msg.text}</p>
                      </div>
                      <span className="text-[8px] text-slate-500 mt-0.5 font-mono">{msg.time}</span>
                    </div>
                  );
                })}
              </div>

              {/* Footer Input Area */}
              <div className="p-3 border-t border-slate-800 bg-slate-950/40 space-y-2">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={newGameChatMessage}
                    onChange={(e) => setNewGameChatMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSendGameChatMessage();
                    }}
                    placeholder="Écrire un message..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={handleSendGameChatMessage}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 rounded-xl flex items-center justify-center transition-all active:scale-95"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between text-[8px] text-slate-500">
                  <span>Envoi en cours sur le canal sécurisé</span>
                  <button
                    onClick={() => {
                      setShowGameChat(false);
                      setShowExitConfirmModal(true);
                    }}
                    className="text-indigo-400 hover:underline uppercase font-extrabold"
                  >
                    Aller au chat principal 💬
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CHAT DE PARTIE / DEBRIEF MODAL APRES JEU OU QUITTER */}
      <AnimatePresence>
        {showExitConfirmModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/95 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-slate-900 border border-indigo-500/30 p-5 rounded-2xl max-w-sm w-full space-y-4 shadow-[0_0_30px_rgba(79,70,229,0.4)] text-left"
            >
              <div className="text-center space-y-2">
                <span className="text-4xl block">🎮</span>
                <h3 className="font-extrabold text-sm text-white uppercase tracking-tight">Partie en ligne terminée !</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Voulez-vous continuer à debriefer et discuter avec les autres joueurs dans l'espace de discussion principal ?
                </p>
              </div>

              <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
                <span className="text-[9px] text-indigo-400 font-bold uppercase block">Joueurs du salon actifs :</span>
                <div className="flex flex-wrap gap-1.5">
                  {playersList.map((p) => (
                    <span key={p} className="bg-slate-800 text-[10px] px-2.5 py-1 rounded-md border border-slate-700/50">
                      @{p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    setShowExitConfirmModal(false);
                    onClose();
                    if (onNavigateToTab) {
                      onNavigateToTab('chats');
                    }
                  }}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-xl uppercase transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  Aller discuter dans le chat 💬
                </button>

                <button
                  onClick={() => {
                    setShowExitConfirmModal(false);
                    onClose();
                  }}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold py-2.5 rounded-xl uppercase transition-all border border-slate-700"
                >
                  Retourner au menu principal
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RULES / CONSIGNES MODAL */}
      <AnimatePresence>
        {showRulesModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/90 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-slate-900 border border-indigo-500/30 p-5 rounded-2xl max-w-sm w-full space-y-4 shadow-[0_0_30px_rgba(79,70,229,0.3)] text-left"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{game.logo}</span>
                  <div>
                    <h3 className="font-extrabold text-sm text-white uppercase tracking-tight">Consignes du jeu</h3>
                    <p className="text-[10px] text-indigo-400 font-bold uppercase">{game.title}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowRulesModal(false)}
                  className="text-slate-400 hover:text-white font-bold text-lg px-2"
                >
                  ×
                </button>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-3.5 rounded-xl border border-slate-800 italic">
                  "{
                    game.id === 'love-friendship' ? "Répondez sincèrement à une série de questions et de dilemmes relationnels à deux (ou contre l'ordinateur) pour évaluer votre taux d'affinité et découvrir si votre relation relève de l'amour ou d'une amitié complice !" :
                    game.id === 'tic-tac-toe' ? "Alignez 3 symboles identiques (X ou O) horizontalement, verticalement ou en diagonale pour battre votre adversaire ! À tour de rôle, cliquez sur une case vide pour y placer votre symbole." :
                    game.id === 'memory-match' ? "Retournez deux cartes à chaque tour pour dénicher des paires d'emojis identiques. Si elles correspondent, vous marquez un point, sinon elles se retournent et c'est au joueur suivant. Soyez attentif et mémorisez bien leurs positions !" :
                    game.id === 'quiz-challenge' ? "Testez votre culture générale ! À chaque question, sélectionnez la bonne réponse parmi les 4 propositions. Soyez rapide car le chronomètre tourne et plus vous répondez vite, plus vous gagnez de points !" :
                    game.id === 'snake-survival' ? "Le classique jeu du serpent ! Dirigez le serpent à l'aide des flèches à l'écran (ou au clavier) pour manger les fruits rouges. À chaque pomme avalée, votre serpent grandit et votre score augmente. Évitez absolument de toucher les bordures ou votre propre corps sous peine d'élimination !" :
                    partyGameDetail ? (partyGameDetail.rules || partyGameDetail.description) : (game.description || "Pas de consignes spécifiques renseignées pour ce jeu.")
                  }"
                </p>
                
                <div className="bg-indigo-950/40 p-3 rounded-xl border border-indigo-500/10 space-y-1">
                  <span className="text-[9px] text-indigo-400 font-black uppercase tracking-wider block">Astuce Pro</span>
                  <p className="text-[10px] text-slate-400">
                    Les scores sont enregistrés en temps réel. Si vous jouez contre l'ordinateur, restez vigilant face à ses coups stratégiques et préparez-vous à de nombreux gages !
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowRulesModal(false)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 rounded-xl uppercase transition-all shadow-md"
              >
                Compris, c'est parti ! 🚀
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==========================================
// 1. TIC-TAC-TOE PLAYABLE GAME COMPONENT
// ==========================================
function TicTacToeGame({ currentUser, vsPC, difficulty, playersList, startingPlayer }: any) {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [activePlayerIdx, setActivePlayerIdx] = useState(0);
  const [winner, setWinner] = useState<string | null>(null);
  const [isDraw, setIsDraw] = useState(false);

  useEffect(() => {
    const startIdx = playersList.indexOf(startingPlayer);
    setActivePlayerIdx(startIdx >= 0 ? startIdx : 0);
  }, [startingPlayer, playersList]);

  const activePlayer = playersList[activePlayerIdx];

  // Computer's turn algorithm
  useEffect(() => {
    if (vsPC && activePlayer === 'Ordinateur' && !winner && !isDraw) {
      const timer = setTimeout(() => {
        makeComputerMove();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [activePlayer, vsPC, winner, isDraw]);

  const checkWinner = (grid: (string | null)[]) => {
    const wins = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < wins.length; i++) {
      const [a, b, c] = wins[i];
      if (grid[a] && grid[a] === grid[b] && grid[a] === grid[c]) {
        return grid[a];
      }
    }
    return null;
  };

  const handleCellClick = (idx: number) => {
    if (board[idx] || winner || isDraw) return;
    if (vsPC && activePlayer === 'Ordinateur') return; // wait for Computer

    const sign = activePlayerIdx === 0 ? 'X' : 'O';
    const newBoard = [...board];
    newBoard[idx] = sign;
    setBoard(newBoard);

    const gameWinnerSign = checkWinner(newBoard);
    if (gameWinnerSign) {
      setWinner(activePlayer);
    } else if (newBoard.every((cell) => cell !== null)) {
      setIsDraw(true);
    } else {
      // Toggle player turn
      setActivePlayerIdx((prev) => (prev + 1) % playersList.length);
    }
  };

  const makeComputerMove = () => {
    const availableCells = board.map((cell, idx) => (cell === null ? idx : null)).filter((val) => val !== null) as number[];
    if (availableCells.length === 0) return;

    let targetCell = availableCells[Math.floor(Math.random() * availableCells.length)];

    // Smart computer moves based on medium or hard difficulty
    if (difficulty === 'medium' || difficulty === 'hard') {
      const signSelf = 'O';
      const signOpponent = 'X';

      // 1. Try to win in one move
      for (const cell of availableCells) {
        const testBoard = [...board];
        testBoard[cell] = signSelf;
        if (checkWinner(testBoard) === 'Ordinateur') {
          targetCell = cell;
          break;
        }
      }

      // 2. Block player from winning
      if (board[targetCell] !== null) {
        for (const cell of availableCells) {
          const testBoard = [...board];
          testBoard[cell] = signOpponent;
          if (checkWinner(testBoard)) {
            targetCell = cell;
            break;
          }
        }
      }
    }

    const newBoard = [...board];
    newBoard[targetCell] = 'O';
    setBoard(newBoard);

    const gameWinnerSign = checkWinner(newBoard);
    if (gameWinnerSign) {
      setWinner('Ordinateur');
    } else if (newBoard.every((cell) => cell !== null)) {
      setIsDraw(true);
    } else {
      setActivePlayerIdx(0); // return turn to player
    }
  };

  const handleRestart = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsDraw(false);
    setActivePlayerIdx(0);
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-2">
      <div className="text-center">
        <h3 className="font-bold text-base flex items-center justify-center gap-1.5 text-indigo-400">
          ⚔️ Tic-Tac-Toe Arena
        </h3>
        <p className="text-[10px] text-slate-400 mt-1">Starting beginner: {startingPlayer}</p>

        {/* Turn indicator */}
        <div className="mt-4 inline-block bg-slate-800 border border-slate-700 rounded-xl px-4 py-1 text-xs">
          {winner ? (
            <span className="text-yellow-400 font-extrabold font-sans">🎉 Gagnant : {winner} !</span>
          ) : isDraw ? (
            <span className="text-slate-300">⚖️ Match Nul !</span>
          ) : (
            <span>Tour de : <strong className="text-indigo-400">@{activePlayer}</strong> ({activePlayerIdx === 0 ? 'X' : 'O'})</span>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-2.5 max-w-[240px] mx-auto aspect-square my-6 w-full">
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleCellClick(idx)}
            className="bg-slate-800 border-2 border-slate-700 hover:border-indigo-500 rounded-2xl flex items-center justify-center text-3xl font-bold transition-all"
          >
            {cell === 'X' && <span className="text-indigo-400">X</span>}
            {cell === 'O' && <span className="text-rose-400">O</span>}
          </button>
        ))}
      </div>

      {/* Restart */}
      <button
        onClick={handleRestart}
        className="w-full max-w-xs mx-auto bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all"
      >
        <RefreshCw className="w-3.5 h-3.5" /> Recommencer
      </button>
    </div>
  );
}

// ==========================================
// 2. MEMORY MATCH PLAYABLE GAME COMPONENT
// ==========================================
function MemoryGame({ vsPC, difficulty, playersList, startingPlayer }: any) {
  const EMOJI_SET = ['🍔', '🍕', '🌮', '🍦', '🍩', '🥑', '🍍', '🍓', '🏀', '🎮', '🧩', '🚀', '🚗', '🐱', '🦊', '🦁'];

  const [cards, setCards] = useState<{ id: number; emoji: string; isFlipped: boolean; isMatched: boolean }[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [playerScores, setPlayerScores] = useState<Record<string, number>>({});
  const [activePlayerIdx, setActivePlayerIdx] = useState(0);
  const [movesCount, setMovesCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    // Determine card counts based on difficulty
    const pairsCount = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;
    const selectedEmojis = EMOJI_SET.slice(0, pairsCount);
    const deck = [...selectedEmojis, ...selectedEmojis]
      .map((emoji, index) => ({ id: index, emoji, isFlipped: false, isMatched: false }))
      .sort(() => Math.random() - 0.5);

    setCards(deck);

    // Initialize scores
    const scores: Record<string, number> = {};
    playersList.forEach((p: string) => {
      scores[p] = 0;
    });
    setPlayerScores(scores);

    const startIdx = playersList.indexOf(startingPlayer);
    setActivePlayerIdx(startIdx >= 0 ? startIdx : 0);
  }, [difficulty, playersList, startingPlayer]);

  const activePlayer = playersList[activePlayerIdx];

  // Computer AI move logic
  useEffect(() => {
    if (vsPC && activePlayer === 'Ordinateur' && !gameOver && selectedIndices.length === 0) {
      const timer = setTimeout(() => {
        makeComputerMove();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [activePlayer, vsPC, gameOver, selectedIndices]);

  const handleCardClick = (idx: number) => {
    if (cards[idx].isFlipped || cards[idx].isMatched || selectedIndices.length >= 2) return;
    if (vsPC && activePlayer === 'Ordinateur') return;

    flipCard(idx);
  };

  const flipCard = (idx: number) => {
    const newCards = [...cards];
    newCards[idx].isFlipped = true;
    setCards(newCards);

    const newSelected = [...selectedIndices, idx];
    setSelectedIndices(newSelected);

    if (newSelected.length === 2) {
      setMovesCount((prev) => prev + 1);
      const [firstIdx, secondIdx] = newSelected;

      if (newCards[firstIdx].emoji === newCards[secondIdx].emoji) {
        // MATCH FOUND
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[firstIdx].isMatched = true;
          matchedCards[secondIdx].isMatched = true;
          setCards(matchedCards);

          // Update Score
          setPlayerScores((prev) => ({
            ...prev,
            [activePlayer]: prev[activePlayer] + 1,
          }));

          setSelectedIndices([]);

          // Check if game over
          if (matchedCards.every((c) => c.isMatched)) {
            setGameOver(true);
          }
        }, 500);
      } else {
        // NO MATCH
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[firstIdx].isFlipped = false;
          resetCards[secondIdx].isFlipped = false;
          setCards(resetCards);
          setSelectedIndices([]);

          // Toggle Turn
          setActivePlayerIdx((prev) => (prev + 1) % playersList.length);
        }, 1000);
      }
    }
  };

  const makeComputerMove = () => {
    const unflipIndices = cards.map((c, i) => (!c.isFlipped && !c.isMatched ? i : null)).filter((val) => val !== null) as number[];
    if (unflipIndices.length < 2) return;

    // Easy AI: Selects two random cards
    const first = unflipIndices[Math.floor(Math.random() * unflipIndices.length)];
    const remain = unflipIndices.filter((i) => i !== first);
    const second = remain[Math.floor(Math.random() * remain.length)];

    flipCard(first);
    setTimeout(() => {
      flipCard(second);
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-2">
      <div className="text-center">
        <h3 className="font-bold text-base text-indigo-400">🧠 Memory Match Master</h3>
        <p className="text-[9px] text-slate-400 mt-0.5">Retrouvez les paires d'images</p>

        {/* Live score displays */}
        <div className="flex justify-center gap-3 mt-3">
          {playersList.map((p: string) => (
            <span
              key={p}
              className={`text-[10px] px-3 py-1 rounded-xl font-bold border ${
                activePlayer === p
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              @{p} : {playerScores[p] || 0} pts
            </span>
          ))}
        </div>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-4 gap-2 max-w-[280px] mx-auto my-4 w-full">
        {cards.map((card, idx) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(idx)}
            className={`aspect-square rounded-2xl border-2 flex items-center justify-center text-2xl transition-all duration-300 transform ${
              card.isFlipped || card.isMatched
                ? 'bg-slate-800 border-indigo-500 scale-102'
                : 'bg-slate-900 border-slate-700 text-transparent scale-100 hover:border-slate-500'
            }`}
          >
            {(card.isFlipped || card.isMatched) ? card.emoji : '❓'}
          </button>
        ))}
      </div>

      <div className="text-center">
        {gameOver && (
          <p className="text-xs font-bold text-yellow-400 animate-bounce mb-2">
            🎉 Partie terminée ! Moves : {movesCount}
          </p>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 3. QUIZ CHALLENGE PLAYABLE GAME COMPONENT
// ==========================================
const QUIZ_QUESTIONS = [
  { q: "Quel studio de jeu a créé le légendaire Minecraft ?", options: ["Mojang", "Epic Games", "Valve", "Nintendo"], correct: 0 },
  { q: "Quelle console est la plus vendue de tous les temps ?", options: ["PS2", "Nintendo Switch", "Game Boy", "Wii"], correct: 0 },
  { q: "Quel personnage principal guide le joueur dans Portal ?", options: ["Chell", "Gordon", "GLaDOS", "Wheatley"], correct: 0 },
  { q: "Qui est le créateur emblématique de Super Mario ?", options: ["Shigeru Miyamoto", "Hideo Kojima", "Gabe Newell", "John Carmack"], correct: 0 },
];

function QuizGame({ vsPC, difficulty, playersList }: any) {
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [playerScores, setPlayerScores] = useState<Record<string, number>>({});
  const [activePlayerIdx, setActivePlayerIdx] = useState(0);
  const [quizOver, setQuizOver] = useState(false);

  useEffect(() => {
    const scores: Record<string, number> = {};
    playersList.forEach((p: string) => {
      scores[p] = 0;
    });
    setPlayerScores(scores);
  }, [playersList]);

  const activePlayer = playersList[activePlayerIdx];
  const question = QUIZ_QUESTIONS[activeQuestionIdx];

  // Computer auto answer logic
  useEffect(() => {
    if (vsPC && activePlayer === 'Ordinateur' && !quizOver && selectedOption === null) {
      const timer = setTimeout(() => {
        // Computer picks option. Harder diff = more likely to pick correct answer!
        const correctOpt = question.correct;
        const randomChance = Math.random();
        let chosen = Math.floor(Math.random() * 4);

        if (difficulty === 'hard' && randomChance < 0.85) chosen = correctOpt;
        else if (difficulty === 'medium' && randomChance < 0.65) chosen = correctOpt;

        handleOptionSelect(chosen);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [activePlayer, activeQuestionIdx, vsPC, quizOver, selectedOption]);

  const handleOptionSelect = (optIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);

    const isCorrect = optIdx === question.correct;
    if (isCorrect) {
      setPlayerScores((prev) => ({
        ...prev,
        [activePlayer]: prev[activePlayer] + 10,
      }));
    }

    // Go to next player turn or next question after delay
    setTimeout(() => {
      setSelectedOption(null);
      if (activePlayerIdx < playersList.length - 1) {
        // next player turn for same question
        setActivePlayerIdx(activePlayerIdx + 1);
      } else {
        // reset to player 1 and go to next question
        setActivePlayerIdx(0);
        if (activeQuestionIdx < QUIZ_QUESTIONS.length - 1) {
          setActiveQuestionIdx(activeQuestionIdx + 1);
        } else {
          setQuizOver(true);
        }
      }
    }, 1200);
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-2">
      <div className="text-center">
        <h3 className="font-bold text-base text-indigo-400">💡 Quiz Challenge</h3>
        <p className="text-[9px] text-slate-400 mt-0.5">Le choc des cerveaux</p>

        {/* Live scores */}
        <div className="flex justify-center gap-3 mt-3">
          {playersList.map((p: string) => (
            <span
              key={p}
              className={`text-[10px] px-2.5 py-1 rounded-xl font-bold border ${
                activePlayer === p
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              @{p} : {playerScores[p] || 0} pts
            </span>
          ))}
        </div>
      </div>

      {!quizOver ? (
        <div className="space-y-4 my-4 flex-1 flex flex-col justify-center">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 text-center">
            <span className="text-[10px] text-indigo-400 font-bold uppercase block mb-1">
              Question {activeQuestionIdx + 1} de {QUIZ_QUESTIONS.length}
            </span>
            <p className="text-xs font-bold leading-relaxed">{question.q}</p>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {question.options.map((opt, i) => {
              const isSelected = selectedOption === i;
              const isCorrect = i === question.correct;
              let style = 'bg-slate-800 border-slate-700 hover:border-indigo-500';

              if (selectedOption !== null) {
                if (isCorrect) style = 'bg-green-600 text-white border-green-600 scale-101';
                else if (isSelected) style = 'bg-red-600 text-white border-red-600 scale-99';
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleOptionSelect(i)}
                  disabled={selectedOption !== null}
                  className={`w-full p-3 rounded-xl border text-left text-xs font-semibold transition-all flex justify-between items-center ${style}`}
                >
                  <span>{opt}</span>
                  {selectedOption !== null && isCorrect && <Check className="w-4 h-4 text-white" />}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="text-center py-10 space-y-4 flex-1 flex flex-col justify-center">
          <span className="text-5xl block">🏆</span>
          <h4 className="text-lg font-bold">Podium Final</h4>
          <div className="space-y-2">
            {Object.entries(playerScores)
              .sort((a: any, b: any) => (b[1] as number) - (a[1] as number))
              .map(([player, score]: any, idx) => (
                <div key={player} className="bg-slate-800 p-2.5 rounded-xl flex justify-between text-xs max-w-xs mx-auto">
                  <span>
                    {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'} @{player}
                  </span>
                  <span className="font-bold">{score} pts</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 4. RETRO SNAKE PLAYABLE GAME COMPONENT
// ==========================================
function SnakeGame({ vsPC, playersList }: any) {
  const [snake, setSnake] = useState<{ x: number; y: number }[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState<'UP' | 'DOWN' | 'LEFT' | 'RIGHT'>('RIGHT');
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const gridCount = 20;

  // Snake speed ticker
  useEffect(() => {
    if (gameOver) return;
    const ticker = setInterval(() => {
      moveSnake();
    }, 180);
    return () => clearInterval(ticker);
  }, [snake, direction, gameOver]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' && direction !== 'DOWN') setDirection('UP');
      else if (e.key === 'ArrowDown' && direction !== 'UP') setDirection('DOWN');
      else if (e.key === 'ArrowLeft' && direction !== 'RIGHT') setDirection('LEFT');
      else if (e.key === 'ArrowRight' && direction !== 'LEFT') setDirection('RIGHT');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const moveSnake = () => {
    const head = { ...snake[0] };

    if (direction === 'UP') head.y -= 1;
    else if (direction === 'DOWN') head.y += 1;
    else if (direction === 'LEFT') head.x -= 1;
    else if (direction === 'RIGHT') head.x += 1;

    // Self-Collision or Wall check
    if (
      head.x < 0 || head.y < 0 ||
      head.x >= gridCount || head.y >= gridCount ||
      snake.some((segment) => segment.x === head.x && segment.y === head.y)
    ) {
      setGameOver(true);
      return;
    }

    const newSnake = [head, ...snake];

    // Food consumption check
    if (head.x === food.x && head.y === food.y) {
      setScore((prev) => prev + 10);
      generateFood();
    } else {
      newSnake.pop(); // remove tail
    }

    setSnake(newSnake);
  };

  const generateFood = () => {
    const rx = Math.floor(Math.random() * gridCount);
    const ry = Math.floor(Math.random() * gridCount);
    setFood({ x: rx, y: ry });
  };

  const handleRestart = () => {
    setSnake([{ x: 10, y: 10 }]);
    setScore(0);
    setGameOver(false);
    setDirection('RIGHT');
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-2">
      <div className="text-center">
        <h3 className="font-bold text-base text-indigo-400">🐍 Snake Survival</h3>
        <p className="text-[10px] text-slate-400">Score de Survie : <span className="font-mono font-bold text-indigo-400">{score} pts</span></p>
      </div>

      {/* Grid Canvas */}
      <div className="relative w-[200px] h-[200px] mx-auto bg-slate-950 border-2 border-slate-700 rounded-2xl my-4 overflow-hidden shadow-2xl">
        {/* Render Snake */}
        {snake.map((seg, idx) => (
          <div
            key={idx}
            style={{
              left: `${seg.x * 10}px`,
              top: `${seg.y * 10}px`,
              width: '10px',
              height: '10px',
            }}
            className={`absolute rounded-sm ${idx === 0 ? 'bg-indigo-400' : 'bg-emerald-500'}`}
          />
        ))}

        {/* Render Food */}
        <div
          style={{
            left: `${food.x * 10}px`,
            top: `${food.y * 10}px`,
            width: '10px',
            height: '10px',
          }}
          className="absolute bg-red-500 rounded-full animate-pulse"
        />

        {/* Game Over modal inside board */}
        {gameOver && (
          <div className="absolute inset-0 bg-slate-950/80 flex flex-col justify-center items-center text-center p-2">
            <span className="text-xs font-black text-red-500 block mb-1">FIN DE PARTIE ☠️</span>
            <button
              onClick={handleRestart}
              className="bg-indigo-600 text-white text-[9px] font-bold px-2 py-1 rounded"
            >
              Restart
            </button>
          </div>
        )}
      </div>

      {/* Interactive Mobile Touch buttons */}
      <div className="flex flex-col items-center gap-1.5 max-w-[150px] mx-auto pb-2 shrink-0">
        <button
          onClick={() => direction !== 'DOWN' && setDirection('UP')}
          className="w-10 h-10 bg-slate-800 border border-slate-700 hover:bg-slate-700 active:scale-90 flex items-center justify-center text-xs font-bold rounded-lg"
        >
          ▲
        </button>
        <div className="flex gap-4">
          <button
            onClick={() => direction !== 'RIGHT' && setDirection('LEFT')}
            className="w-10 h-10 bg-slate-800 border border-slate-700 hover:bg-slate-700 active:scale-90 flex items-center justify-center text-xs font-bold rounded-lg"
          >
            ◀
          </button>
          <button
            onClick={() => direction !== 'LEFT' && setDirection('RIGHT')}
            className="w-10 h-10 bg-slate-800 border border-slate-700 hover:bg-slate-700 active:scale-90 flex items-center justify-center text-xs font-bold rounded-lg"
          >
            ▶
          </button>
        </div>
        <button
          onClick={() => direction !== 'UP' && setDirection('DOWN')}
          className="w-10 h-10 bg-slate-800 border border-slate-700 hover:bg-slate-700 active:scale-90 flex items-center justify-center text-xs font-bold rounded-lg"
        >
          ▼
        </button>
      </div>
    </div>
  );
}

// ==========================================
// 5. LOVE OR FRIENDSHIP FULL PLAYABLE GAME
// ==========================================
interface QuestionCard {
  id: number;
  question: string;
  optionLove: string;
  optionFriend: string;
}

const LF_QUESTIONS: QuestionCard[] = [
  {
    id: 1,
    question: "Si l'un de nous gagne 1 000 000 € au loto, que fait-on ?",
    optionLove: "On fusionne tout sur un projet commun de vie de rêve 💖",
    optionFriend: "Partage strict 50/50, chacun garde son indépendance 🤝"
  },
  {
    id: 2,
    question: "En cas de coup de blues à 3h du matin, peut-on appeler l'autre ?",
    optionLove: "Toujours ! Pas de limites d'heures entre nous 💖",
    optionFriend: "Seulement en cas d'urgence absolue, sinon on s'écrit demain 🤝"
  },
  {
    id: 3,
    question: "Votre soirée idéale ensemble ressemble plutôt à...",
    optionLove: "Un tête-à-tête intime aux chandelles avec musique douce 💖",
    optionFriend: "Une session gaming canapé frénétique avec pizza et rires 🤝"
  },
  {
    id: 4,
    question: "Si l'autre part vivre à l'autre bout du monde pendant 3 ans...",
    optionLove: "On s'appelle tous les jours, la distance renforce les sentiments 💖",
    optionFriend: "On s'écrira moins, mais notre complicité restera inchangée 🤝"
  },
  {
    id: 5,
    question: "Si un ami vous confie un secret embarrassant sur l'autre...",
    optionLove: "Je lui répète immédiatement par honnêteté fusionnelle 💖",
    optionFriend: "Je garde le secret pour ne pas créer d'histoires inutiles 🤝"
  },
  {
    id: 6,
    question: "Quel cadeau ferait le plus plaisir pour un anniversaire ?",
    optionLove: "Un objet fait main personnalisé avec une forte valeur sentimentale 💖",
    optionFriend: "Un cadeau fun, utile ou un voyage mémorable partagé à plusieurs 🤝"
  },
  {
    id: 7,
    question: "Pour vous, l'âme sœur doit avant tout être...",
    optionLove: "Une passion dévorante, une alchimie physique et spirituelle 💖",
    optionFriend: "Un meilleur ami et confident avec qui on peut être 100% soi-même 🤝"
  },
  {
    id: 8,
    question: "Qui a le droit de choisir le programme de la soirée ?",
    optionLove: "On trouve un compromis parfait pour faire plaisir à l'autre 💖",
    optionFriend: "C'est un pierre-feuille-ciseaux impitoyable à chaque fois ! 🤝"
  }
];

export function LoveFriendshipGame({ currentUser, vsPC, playersList }: any) {
  const [partnerName, setPartnerName] = useState('Amélie');
  const [gameMode, setGameMode] = useState<'solo' | 'duo'>('solo'); // solo = VS AI/Simulated, duo = Pass & Play local
  const [step, setStep] = useState<'setup' | 'playing' | 'calculating' | 'result'>('setup');
  
  // Quiz progress state
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  
  // Answers recorded
  // key: questionId, value: 'LOVE' | 'FRIEND'
  const [player1Answers, setPlayer1Answers] = useState<Record<number, 'LOVE' | 'FRIEND'>>({});
  const [player2Answers, setPlayer2Answers] = useState<Record<number, 'LOVE' | 'FRIEND'>>({});
  const [activeAnsweringPlayer, setActiveAnsweringPlayer] = useState<1 | 2>(1);

  // Sound generator
  const playRetroTone = (type: 'beep' | 'success' | 'calc') => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const now = audioCtx.currentTime;
      
      if (type === 'beep') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start();
        osc.stop(now + 0.1);
      } else if (type === 'success') {
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gain1 = audioCtx.createGain();
        const gain2 = audioCtx.createGain();
        
        osc1.connect(gain1); gain1.connect(audioCtx.destination);
        osc2.connect(gain2); gain2.connect(audioCtx.destination);
        
        osc1.type = 'triangle'; osc2.type = 'sine';
        osc1.frequency.setValueAtTime(523.25, now); // C5
        osc2.frequency.setValueAtTime(659.25, now + 0.1); // E5
        
        gain1.gain.setValueAtTime(0.1, now);
        gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        gain2.gain.setValueAtTime(0.1, now + 0.1);
        gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        
        osc1.start(); osc1.stop(now + 0.25);
        osc2.start(now + 0.1); osc2.stop(now + 0.35);
      } else if (type === 'calc') {
        // Sci-Fi sweep
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.8);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
        osc.start();
        osc.stop(now + 0.8);
      }
    } catch (e) {
      // Audio blocked or not supported
    }
  };

  const handleSelectAnswer = (option: 'LOVE' | 'FRIEND') => {
    playRetroTone('beep');
    const qId = LF_QUESTIONS[currentQuestionIdx].id;

    if (gameMode === 'solo') {
      // Record Player 1 choice
      setPlayer1Answers(prev => ({ ...prev, [qId]: option }));
      
      // Simulate Partner choice based on simple heuristics or random to keep it spicy!
      // Partner also has a character personality
      const randomFactor = Math.random() > 0.45;
      const partnerChoice = randomFactor ? option : (option === 'LOVE' ? 'FRIEND' : 'LOVE');
      setPlayer2Answers(prev => ({ ...prev, [qId]: partnerChoice }));

      if (currentQuestionIdx < LF_QUESTIONS.length - 1) {
        setCurrentQuestionIdx(prev => prev + 1);
      } else {
        triggerCalculation();
      }
    } else {
      // Duo Mode (Pass & Play)
      if (activeAnsweringPlayer === 1) {
        setPlayer1Answers(prev => ({ ...prev, [qId]: option }));
        if (currentQuestionIdx < LF_QUESTIONS.length - 1) {
          setCurrentQuestionIdx(prev => prev + 1);
        } else {
          // Finished Player 1, now pass to Player 2
          playRetroTone('success');
          setActiveAnsweringPlayer(2);
          setCurrentQuestionIdx(0);
        }
      } else {
        setPlayer2Answers(prev => ({ ...prev, [qId]: option }));
        if (currentQuestionIdx < LF_QUESTIONS.length - 1) {
          setCurrentQuestionIdx(prev => prev + 1);
        } else {
          // Finished both!
          triggerCalculation();
        }
      }
    }
  };

  const triggerCalculation = () => {
    setStep('calculating');
    let tick = 0;
    const interval = setInterval(() => {
      playRetroTone('calc');
      tick++;
      if (tick >= 3) {
        clearInterval(interval);
        setStep('result');
        playRetroTone('success');
      }
    }, 800);
  };

  // Compatibility score calculation
  const calculateResults = () => {
    let matchesCount = 0;
    let loveCount1 = 0;
    let loveCount2 = 0;

    LF_QUESTIONS.forEach(q => {
      const a1 = player1Answers[q.id];
      const a2 = player2Answers[q.id];
      if (a1 === a2) matchesCount++;
      if (a1 === 'LOVE') loveCount1++;
      if (a2 === 'LOVE') loveCount2++;
    });

    // Score based on agreement of choices
    const alignmentPct = Math.round((matchesCount / LF_QUESTIONS.length) * 100);
    
    // Love score based on how many 'LOVE' answers both chose
    const totalLoveChose = loveCount1 + loveCount2;
    const maxLoveChose = LF_QUESTIONS.length * 2;
    const lovePct = Math.round((totalLoveChose / maxLoveChose) * 100);

    let title = "Potes Cosmiques 👾";
    let desc = "Votre relation est basée sur une amitié saine, libre et pleine de délires gaming !";
    let type: 'love' | 'friendship' | 'secret' = 'friendship';

    if (alignmentPct >= 75) {
      if (lovePct >= 60) {
        title = "Âmes Sœurs Fusionnelles 🔥";
        desc = "C'est l'alchimie absolue ! Vos cœurs battent sur la même fréquence. L'Amour avec un grand A !";
        type = 'love';
      } else {
        title = "Complicité Intergalactique 🌌";
        desc = "Une amitié indestructible et fusionnelle. Vous vous comprenez sans même parler.";
        type = 'friendship';
      }
    } else if (alignmentPct >= 50) {
      if (lovePct >= 50) {
        title = "Tension Amoureuse Secrète 💕";
        desc = "Il y a de l'électricité dans l'air ! Entre amour secret et amitié complice, le pas est prêt à être franchi.";
        type = 'secret';
      } else {
        title = "Meilleurs Potes de Canapé 🍕";
        desc = "Toujours prêts à partager une pizza, un bon jeu rétro et des fous rires garantis.";
        type = 'friendship';
      }
    } else {
      title = "Alliances de Contraires ⚡";
      desc = "Vous êtes le feu et la glace ! Des divergences amusantes qui rendent vos échanges électriques.";
      type = 'friendship';
    }

    return { alignmentPct, lovePct, title, desc, type };
  };

  const handleRestart = () => {
    setStep('setup');
    setCurrentQuestionIdx(0);
    setPlayer1Answers({});
    setPlayer2Answers({});
    setActiveAnsweringPlayer(1);
  };

  const results = step === 'result' ? calculateResults() : null;

  return (
    <div className="flex-1 flex flex-col justify-between py-2 overflow-y-auto max-w-md mx-auto w-full select-none text-slate-100">
      
      {/* 1. SETUP PHASE */}
      {step === 'setup' && (
        <div className="space-y-5 flex flex-col justify-center h-full">
          <div className="text-center">
            <span className="text-5xl block mb-2 animate-bounce">💖</span>
            <h3 className="text-xl font-extrabold tracking-tight uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">
              Love Or Friendship
            </h3>
            <p className="text-xs text-neutral-400 max-w-xs mx-auto mt-1">
              Êtes-vous de simples potes de jeu ou des âmes sœurs destinées au grand amour ? Faites le test ultime !
            </p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl space-y-4">
            {/* Mode Selector */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-neutral-400 uppercase font-black tracking-wider block">Mode de jeu</span>
              <div className="grid grid-cols-2 gap-2 bg-black p-1 rounded-xl">
                <button
                  onClick={() => setGameMode('solo')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    gameMode === 'solo' ? 'bg-indigo-600 text-white shadow-md' : 'text-neutral-400'
                  }`}
                >
                  🔮 Solo vs Compagnon
                </button>
                <button
                  onClick={() => setGameMode('duo')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    gameMode === 'duo' ? 'bg-indigo-600 text-white shadow-md' : 'text-neutral-400'
                  }`}
                >
                  👥 Pass & Play Duo
                </button>
              </div>
            </div>

            {/* Partner select */}
            {gameMode === 'solo' ? (
              <div className="space-y-1.5">
                <span className="text-[10px] text-neutral-400 uppercase font-black tracking-wider block">
                  Choisir votre partenaire de test
                </span>
                <select
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-xl text-xs outline-none text-slate-200"
                >
                  <option value="Amélie">@Amélie (La geekette complice) 🌸</option>
                  <option value="J=P-D">@J=P-D (Le mage mystérieux) 🧙‍♂️</option>
                  <option value="K. komlan">@K. komlan (L'ami fidèle) 🐶</option>
                  <option value="Koffi de Cotonou">@Koffi de Cotonou (Le stratège) 🦁</option>
                </select>
              </div>
            ) : (
              <div className="space-y-1.5 bg-neutral-950 p-2.5 border border-neutral-800/60 rounded-xl text-center">
                <span className="text-[10px] text-indigo-400 font-bold block">🚨 Règle du Pass & Play</span>
                <p className="text-[10px] text-neutral-400">
                  Joueur 1 répond d'abord à toutes les questions en cachette, puis passe le téléphone au Joueur 2 !
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              playRetroTone('success');
              setStep('playing');
            }}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-2xl text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all"
          >
            Commencer le Test ! 🚀
          </button>
        </div>
      )}

      {/* 2. PLAYING PHASE */}
      {step === 'playing' && (
        <div className="space-y-5 flex flex-col justify-between h-full py-4">
          <div className="text-center">
            <div className="flex justify-between items-center px-2">
              <span className="text-[10px] font-bold text-neutral-400 uppercase font-mono">
                {gameMode === 'solo' 
                  ? `Match avec @${partnerName}` 
                  : `Joueur ${activeAnsweringPlayer} / 2`
                }
              </span>
              <span className="text-[10px] font-bold text-indigo-400 font-mono">
                {currentQuestionIdx + 1} / {LF_QUESTIONS.length}
              </span>
            </div>

            {/* PASS & PLAY INTERMEDIATE TRANSITION */}
            {gameMode === 'duo' && currentQuestionIdx === 0 && activeAnsweringPlayer === 2 && (
              <div className="bg-indigo-900/30 border border-indigo-500/20 p-3 rounded-xl my-2 text-center">
                <p className="text-xs text-indigo-300 font-bold">
                  🔄 Tour du Joueur 2 ! Passez le téléphone à votre partenaire !
                </p>
              </div>
            )}

            {/* Progress Bar */}
            <div className="w-full bg-neutral-900 h-1 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-indigo-500 h-full transition-all duration-300"
                style={{ width: `${((currentQuestionIdx + 1) / LF_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* CARD SCENARIO CONTAINER */}
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-3xl relative overflow-hidden my-4 shadow-xl text-center flex flex-col justify-center min-h-[160px]">
            <span className="text-4xl block mb-3">💬</span>
            <h4 className="font-extrabold text-sm text-white tracking-tight leading-relaxed">
              {LF_QUESTIONS[currentQuestionIdx].question}
            </h4>
          </div>

          {/* TWO BIG INTERACTIVE BUTTONS */}
          <div className="space-y-3.5">
            <button
              onClick={() => handleSelectAnswer('LOVE')}
              className="w-full bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white p-4 rounded-2xl font-bold flex items-center gap-3 transition-all active:scale-98 text-left border border-rose-500/10 shadow-lg group"
            >
              <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform">
                💖
              </div>
              <div>
                <span className="text-[10px] text-rose-200 uppercase font-black tracking-wider block">Choix Amour (Fusionnel)</span>
                <span className="text-xs text-white mt-0.5 block font-medium">
                  {LF_QUESTIONS[currentQuestionIdx].optionLove}
                </span>
              </div>
            </button>

            <button
              onClick={() => handleSelectAnswer('FRIEND')}
              className="w-full bg-gradient-to-r from-indigo-700 to-blue-700 hover:from-indigo-600 hover:to-blue-600 text-white p-4 rounded-2xl font-bold flex items-center gap-3 transition-all active:scale-98 text-left border border-indigo-500/10 shadow-lg group"
            >
              <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform">
                🤝
              </div>
              <div>
                <span className="text-[10px] text-indigo-200 uppercase font-black tracking-wider block">Choix Amitié (Indépendant)</span>
                <span className="text-xs text-white mt-0.5 block font-medium">
                  {LF_QUESTIONS[currentQuestionIdx].optionFriend}
                </span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* 3. CALCULATING PHASE */}
      {step === 'calculating' && (
        <div className="flex-1 flex flex-col items-center justify-center space-y-4">
          <div className="relative">
            {/* Spinning glowing core */}
            <div className="w-24 h-24 rounded-full border-4 border-dashed border-indigo-500 animate-spin flex items-center justify-center" />
            <div className="absolute inset-0 flex items-center justify-center text-4xl animate-pulse">
              💖
            </div>
          </div>
          <div className="text-center space-y-1">
            <h4 className="font-extrabold text-xs uppercase tracking-widest text-indigo-400">Analyse Synaptique</h4>
            <p className="text-[10px] text-neutral-400 animate-pulse">Calcul de compatibilité en temps réel...</p>
          </div>
        </div>
      )}

      {/* 4. RESULT VERDICT */}
      {step === 'result' && results && (
        <div className="space-y-4 flex flex-col justify-between h-full py-2">
          <div className="text-center space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 block">Verdict Final</span>
            <h3 className="text-lg font-black tracking-tight text-white uppercase italic">
              {results.title}
            </h3>
          </div>

          {/* Circle Match Percentage Gauge */}
          <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
            {/* Background ring */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                strokeWidth="8"
                stroke="#171717"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                strokeWidth="8"
                stroke={results.alignmentPct >= 75 ? "#4f46e5" : results.alignmentPct >= 50 ? "#ec4899" : "#f59e0b"}
                fill="transparent"
                strokeDasharray="264"
                strokeDashoffset={264 - (264 * results.alignmentPct) / 100}
                className="transition-all duration-1000 ease-out"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-black font-mono tracking-tighter text-white">
                {results.alignmentPct}%
              </span>
              <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider">
                D'Affinité
              </span>
            </div>
          </div>

          {/* Description Card */}
          <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-2xl text-center">
            <p className="text-xs text-neutral-300 leading-relaxed italic">
              "{results.desc}"
            </p>
          </div>

          {/* Detailed results map */}
          <div className="bg-neutral-950 border border-neutral-900 rounded-xl p-2.5 max-h-[120px] overflow-y-auto space-y-1.5 text-left">
            <span className="text-[9px] text-neutral-500 uppercase font-black tracking-wider block border-b border-neutral-900 pb-1 mb-1.5">
              Détail des choix
            </span>
            {LF_QUESTIONS.map((q, idx) => {
              const a1 = player1Answers[q.id];
              const a2 = player2Answers[q.id];
              const isMatch = a1 === a2;
              return (
                <div key={q.id} className="flex justify-between items-center text-[10px] bg-neutral-900/50 p-1.5 rounded-lg border border-neutral-800/20">
                  <span className="text-neutral-300 truncate max-w-[200px]">
                    Q{idx+1}: {q.question}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span title={gameMode === 'solo' ? 'Vous' : 'Joueur 1'}>{a1 === 'LOVE' ? '💖' : '🤝'}</span>
                    <span title={gameMode === 'solo' ? partnerName : 'Joueur 2'}>{a2 === 'LOVE' ? '💖' : '🤝'}</span>
                    <span className={isMatch ? 'text-green-400 font-bold' : 'text-rose-400'}>
                      {isMatch ? '✓' : '✗'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <button
              onClick={handleRestart}
              className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white text-xs font-bold py-2.5 rounded-xl transition-all"
            >
              Nouveau Test
            </button>
            <button
              onClick={() => {
                const link = `${window.location.origin}/?game=love-friendship&score=${results.alignmentPct}`;
                navigator.clipboard.writeText(link);
                alert("Lien de compatibilité copié dans le presse-papier ! 💖");
              }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" /> Partager
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

