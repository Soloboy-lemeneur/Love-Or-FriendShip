/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PartyGameDetail, PARTY_GAMES_LIST } from '../data/partyGamesData';
import { Play, RotateCw, Volume2, Shield, AlertTriangle, ArrowRight, Heart, Sparkles, Smile, Check, X, Award, Eye, Clock, List, Zap, MessageSquare, Flame, HelpCircle } from 'lucide-react';

interface PartyGamesPackProps {
  currentUser: any;
  gameDetail: PartyGameDetail;
  playersList: string[];
  vsPC: boolean;
  onFinished: () => void;
}

export default function PartyGamesPack({ currentUser, gameDetail, playersList, vsPC, onFinished }: PartyGamesPackProps) {
  // Ensure we have active players
  const activePlayers = playersList && playersList.length > 0 ? playersList : [currentUser?.pseudoName || 'Moi', 'Compagnon IA 🤖'];
  
  const [showRules, setShowRules] = useState(false);

  // Game turn / active player
  const [activePlayerIdx, setActivePlayerIdx] = useState(0);
  const activePlayerName = activePlayers[activePlayerIdx];

  // Game stats / scoring
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    activePlayers.forEach(p => { initial[p] = 0; });
    return initial;
  });

  const [lives, setLives] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    activePlayers.forEach(p => { initial[p] = 3; });
    return initial;
  });

  // Common UI feedback
  const [gameLog, setGameLog] = useState<string[]>(['Partie démarrée ! Amusez-vous bien.']);
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: 'success' | 'danger' | 'info' } | null>(null);

  const triggerFeedback = (text: string, type: 'success' | 'danger' | 'info' = 'info') => {
    setFeedbackMsg({ text, type });
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const nextPlayer = () => {
    setActivePlayerIdx((prev) => (prev + 1) % activePlayers.length);
  };

  // State engines based on gameplayType
  // 1. card-choice variables
  const [currentCardContent, setCurrentCardContent] = useState<any>(null);
  const [cardSelectedType, setCardSelectedType] = useState<'action' | 'verite' | null>(null);
  const [revealedSecret, setRevealedSecret] = useState(false);
  const [coinState, setCoinState] = useState<'idle' | 'spinning' | 'pile' | 'face'>('idle');
  const [votedCounts, setVotedCounts] = useState<Record<string, number>>({});
  const [activeIcebergLevel, setActiveIcebergLevel] = useState<'surface' | 'milieu' | 'abysses'>('surface');
  const [hasVoted, setHasVoted] = useState<Record<string, string>>({}); // player -> choice

  // 2. sensor-action variables
  const [isHoldingScanner, setIsHoldingScanner] = useState(false);
  const [scannerProgress, setScannerProgress] = useState(0);
  const [scannerVerdict, setScannerVerdict] = useState<string | null>(null);
  const [isSpinningBottle, setIsSpinningBottle] = useState(false);
  const [bottleAngle, setBottleAngle] = useState(0);
  const [bottleTargetPlayers, setBottleTargetPlayers] = useState<string[]>([]);
  const [clickerScores, setClickerScores] = useState<{ p1: number; p2: number }>({ p1: 0, p2: 0 });
  const [clickerActive, setClickerActive] = useState(false);
  const [chronoStartTime, setChronoStartTime] = useState<number | null>(null);
  const [chronoResult, setChronoResult] = useState<number | null>(null);
  const [isChronoRunning, setIsChronoRunning] = useState(false);
  const [bombTicker, setBombTicker] = useState<number>(15);
  const [bombExploded, setBombExploded] = useState(false);
  const [simonSequence, setSimonSequence] = useState<number[]>([]);
  const [simonUserSequence, setSimonUserSequence] = useState<number[]>([]);
  const [simonActivePad, setSimonActivePad] = useState<number | null>(null);
  const [simonPlayingSequence, setSimonPlayingSequence] = useState(false);
  const [ninjaDrifting, setNinjaDrifting] = useState(false);
  const [ninjaScore, setNinjaScore] = useState(100);
  const [signalColor, setSignalColor] = useState<'grey' | 'green' | 'red'>('grey');
  const [signalReactionTime, setSignalReactionTime] = useState<number | null>(null);
  const [signalTriggerTime, setSignalTriggerTime] = useState<number | null>(null);
  const [powerShakes, setPowerShakes] = useState(0);

  // 3. role-secret variables
  const [assignedRoles, setAssignedRoles] = useState<Record<string, string>>({});
  const [assignedWords, setAssignedWords] = useState<Record<string, string>>({});
  const [secretRevealedPlayers, setSecretRevealedPlayers] = useState<Record<string, boolean>>({});
  const [selectedSecretPlayerToReveal, setSelectedSecretPlayerToReveal] = useState<string | null>(null);
  const [voteTarget, setVoteTarget] = useState<string | null>(null);
  const [gamePhase, setGamePhase] = useState<'setup' | 'day' | 'night' | 'discussion' | 'gameover'>('setup');

  // 4. word-creative variables
  const [creativeInputs, setCreativeInputs] = useState<Record<string, string>>({});
  const [creativeStep, setCreativeStep] = useState(0);
  const [currentLetter, setCurrentLetter] = useState('A');
  const [currentCategory, setCurrentCategory] = useState('Animal');
  const [tabooCard, setTabooCard] = useState<any>(null);
  const [shiritoriHistory, setShiritoriHistory] = useState<string[]>([]);
  const [customWordInput, setCustomWordInput] = useState('');
  const [storyChain, setStoryChain] = useState<string[]>([]);

  // 5. quiz-general variables
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const [quizAnswerChecked, setQuizAnswerChecked] = useState(false);
  const [quizTimer, setQuizTimer] = useState(15);

  // Timer reference
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize specific game variables
  useEffect(() => {
    loadNewRound();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameDetail.id]);

  const loadNewRound = () => {
    setRevealedSecret(false);
    setCardSelectedType(null);
    setHasVoted({});
    setSelectedQuizOption(null);
    setQuizAnswerChecked(false);
    setQuizTimer(15);
    setChronoResult(null);
    setIsChronoRunning(false);
    setBombExploded(false);

    // Load random letter/category for Le Petit Bac
    if (gameDetail.id === 'petit-bac') {
      const letters = gameDetail.presets?.lettres || ['A', 'B', 'M', 'P', 'S'];
      const categories = gameDetail.presets?.categories || ['Métier', 'Animal', 'Fruit/Légume'];
      setCurrentLetter(letters[Math.floor(Math.random() * letters.length)]);
      setCurrentCategory(categories[Math.floor(Math.random() * categories.length)]);
    }

    // Load presets for card-choice
    if (gameDetail.gameplayType === 'card-choice') {
      if (gameDetail.id === 'action-verite') {
        // needs selection between action and verite first
        setCurrentCardContent(null);
      } else if (gameDetail.id === 'je-nai-jamais') {
        const arr = gameDetail.presets || [];
        setCurrentCardContent(arr[Math.floor(Math.random() * arr.length)]);
      } else if (gameDetail.id === 'tu-preferes') {
        const arr = gameDetail.presets || [];
        setCurrentCardContent(arr[Math.floor(Math.random() * arr.length)]);
      } else if (gameDetail.id === 'qui-pourrait') {
        const arr = gameDetail.presets || [];
        setCurrentCardContent(arr[Math.floor(Math.random() * arr.length)]);
      } else if (gameDetail.id === 'tribunal-amis') {
        const allegations = gameDetail.presets || [];
        const randomAlleg = allegations[Math.floor(Math.random() * allegations.length)];
        const targetAccused = activePlayers[Math.floor(Math.random() * activePlayers.length)];
        setCurrentCardContent({ accused: targetAccused, claim: randomAlleg });
      } else if (gameDetail.id === 'paranoia') {
        const questions = gameDetail.presets || [];
        setCurrentCardContent(questions[Math.floor(Math.random() * questions.length)]);
      } else if (gameDetail.id === 'choix-chaud') {
        const takes = gameDetail.presets || [];
        setCurrentCardContent(takes[Math.floor(Math.random() * takes.length)]);
      } else if (gameDetail.id === 'iceberg') {
        const levelPresets = gameDetail.presets?.[activeIcebergLevel] || [];
        setCurrentCardContent(levelPresets[Math.floor(Math.random() * levelPresets.length)]);
      }
    }

    // Initialize secret roles
    if (gameDetail.gameplayType === 'role-secret') {
      const rolesToAssign: Record<string, string> = {};
      const wordsToAssign: Record<string, string> = {};
      const secretRevealed: Record<string, boolean> = {};

      if (gameDetail.id === 'undercover') {
        const randomPack = gameDetail.presets?.[Math.floor(Math.random() * gameDetail.presets.length)] || { normal: 'Chien', infiltré: 'Loup' };
        const infiltréIdx = Math.floor(Math.random() * activePlayers.length);
        activePlayers.forEach((p, idx) => {
          if (idx === infiltréIdx) {
            rolesToAssign[p] = "Infiltré 🕵️";
            wordsToAssign[p] = randomPack.infiltré;
          } else {
            rolesToAssign[p] = "Citoyen 🧑";
            wordsToAssign[p] = randomPack.normal;
          }
          secretRevealed[p] = false;
        });
      } else if (gameDetail.id === 'spyfall') {
        const locations = gameDetail.presets?.lieux || ['La Plage'];
        const targetLoc = locations[Math.floor(Math.random() * locations.length)];
        const spyIdx = Math.floor(Math.random() * activePlayers.length);
        activePlayers.forEach((p, idx) => {
          if (idx === spyIdx) {
            rolesToAssign[p] = "Espion 🕶️";
            wordsToAssign[p] = "Inconnu ???";
          } else {
            rolesToAssign[p] = "Agent Secret";
            wordsToAssign[p] = targetLoc;
          }
          secretRevealed[p] = false;
        });
      } else if (gameDetail.id === 'cameleon') {
        const words = gameDetail.presets?.mots || ['Chat'];
        const correctWord = words[Math.floor(Math.random() * words.length)];
        const chamIdx = Math.floor(Math.random() * activePlayers.length);
        activePlayers.forEach((p, idx) => {
          if (idx === chamIdx) {
            rolesToAssign[p] = "Le Caméléon 🦎";
            wordsToAssign[p] = "???";
          } else {
            rolesToAssign[p] = "Initié 👁️";
            wordsToAssign[p] = correctWord;
          }
          secretRevealed[p] = false;
        });
      } else {
        // General role play (Loup-Garou, Mafia, Avalon, Secret Hitler)
        const rolePool = gameDetail.presets || ['Innocent', 'Coupable'];
        activePlayers.forEach((p, idx) => {
          rolesToAssign[p] = rolePool[idx % rolePool.length];
          secretRevealed[p] = false;
        });
      }

      setAssignedRoles(rolesToAssign);
      setAssignedWords(wordsToAssign);
      setSecretRevealedPlayers(secretRevealed);
      setGamePhase('setup');
    }

    // Initialize Quizzes
    if (gameDetail.gameplayType === 'quiz-general') {
      const idx = Math.floor(Math.random() * (gameDetail.presets?.length || 1));
      setCurrentQuizIndex(idx);
    }
  };

  const awardPoints = (player: string, pts: number) => {
    setScores(prev => ({ ...prev, [player]: (prev[player] || 0) + pts }));
    setGameLog(prev => [`${player} gagne +${pts} points !`, ...prev]);
    triggerFeedback(`+${pts} pts pour ${player} ! 🌟`, 'success');
  };

  const subtractLife = (player: string) => {
    setLives(prev => {
      const nextLives = { ...prev, [player]: Math.max((prev[player] || 0) - 1, 0) };
      if (nextLives[player] === 0) {
        setGameLog(old => [`💀 ${player} a perdu toutes ses vies !`, ...old]);
      } else {
        setGameLog(old => [`💔 ${player} perd une vie !`, ...old]);
      }
      return nextLives;
    });
    triggerFeedback(`Aïe ! ${player} perd une vie ! 💔`, 'danger');
  };

  // ------------------------------------------
  // INTERACTIVE GAME HANDLERS
  // ------------------------------------------

  // Action ou Vérité card selection
  const handleAvCardSelect = (type: 'action' | 'verite') => {
    setCardSelectedType(type);
    const presets = gameDetail.presets;
    if (type === 'action') {
      const list = presets.actions;
      setCurrentCardContent(list[Math.floor(Math.random() * list.length)]);
    } else {
      const list = presets.verities;
      setCurrentCardContent(list[Math.floor(Math.random() * list.length)]);
    }
  };

  // Vote handler
  const handleRegisterVote = (voter: string, choice: string) => {
    setHasVoted(prev => ({ ...prev, [voter]: choice }));
    triggerFeedback(`${voter} a voté ! ✔️`, 'info');
  };

  // Coin spin for Paranoïa
  const spinCoin = () => {
    if (coinState === 'spinning') return;
    setCoinState('spinning');
    setTimeout(() => {
      const outcome = Math.random() > 0.5 ? 'pile' : 'face';
      setCoinState(outcome);
      if (outcome === 'pile') {
        setGameLog(prev => ["La pièce est tombée sur PILE ! La question secrète doit être lue à voix haute ! 📢", ...prev]);
      } else {
        setGameLog(prev => ["La pièce est tombée sur FACE ! Chuuut... La question reste un secret à jamais ! 🤫", ...prev]);
      }
    }, 1200);
  };

  // Scanner for Lie Detector
  const startScanning = () => {
    setIsHoldingScanner(true);
    setScannerProgress(0);
    setScannerVerdict(null);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setScannerProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        const lie = Math.random() > 0.45; // 45% truth, 55% lie for high tension
        setScannerVerdict(lie ? 'MENSONGE DÉTECTÉ 🚨' : 'VÉRITÉ ABSOLUE ✅');
        setIsHoldingScanner(false);
        if (lie) {
          subtractLife(activePlayerName);
        } else {
          awardPoints(activePlayerName, 20);
        }
      }
    }, 100);
  };

  // Spin Bottle handler
  const handleSpinBottle = () => {
    if (isSpinningBottle) return;
    setIsSpinningBottle(true);
    const addedSpin = 1000 + Math.random() * 2000;
    const finalAngle = bottleAngle + addedSpin;
    setBottleAngle(finalAngle);

    setTimeout(() => {
      setIsSpinningBottle(false);
      // Pick 2 random players
      const shuffled = [...activePlayers].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 2);
      setBottleTargetPlayers(selected);
      setGameLog(prev => [`La bouteille désigne ${selected[0]} et ${selected[1]} ! 🍾`, ...prev]);
    }, 2000);
  };

  // Tape l'écran (Clicker Battle)
  const startClickerBattle = () => {
    setClickerScores({ p1: 0, p2: 0 });
    setClickerActive(true);
    setTimeout(() => {
      setClickerActive(false);
      // Announce winner
      const p1Name = activePlayers[0] || 'Joueur 1';
      const p2Name = activePlayers[1] || 'Joueur 2';
      if (clickerScores.p1 > clickerScores.p2) {
        awardPoints(p1Name, 15);
      } else if (clickerScores.p2 > clickerScores.p1) {
        awardPoints(p2Name, 15);
      } else {
        triggerFeedback('Égalité parfaite ! ⚔️', 'info');
      }
    }, 5000);
  };

  // Chrono Pile
  const handleChronoTouch = () => {
    if (!isChronoRunning) {
      setChronoStartTime(performance.now());
      setIsChronoRunning(true);
      setChronoResult(null);
    } else {
      if (chronoStartTime) {
        const elapsed = (performance.now() - chronoStartTime) / 1000;
        setChronoResult(elapsed);
        setIsChronoRunning(false);
        const difference = Math.abs(elapsed - 7.000);
        if (difference < 0.15) {
          awardPoints(activePlayerName, 30);
          triggerFeedback(`Incroyable ! ${elapsed.toFixed(3)}s (Presque parfait !) 🏆`, 'success');
        } else if (difference < 0.5) {
          awardPoints(activePlayerName, 10);
          triggerFeedback(`Bien joué ! ${elapsed.toFixed(3)}s.`, 'info');
        } else {
          subtractLife(activePlayerName);
          triggerFeedback(`Raté ! ${elapsed.toFixed(3)}s.`, 'danger');
        }
      }
    }
  };

  // Bombe à retardement countdown
  useEffect(() => {
    let bombInterval: NodeJS.Timeout | null = null;
    if (gameDetail.id === 'bombe-retardement' && !bombExploded) {
      bombInterval = setInterval(() => {
        setBombTicker(prev => {
          if (prev <= 1) {
            setBombExploded(true);
            subtractLife(activePlayerName);
            setGameLog(old => [`💥 BOOM ! La bombe a explosé dans les mains de ${activePlayerName} !`, ...old]);
            clearInterval(bombInterval!);
            return 15;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (bombInterval) clearInterval(bombInterval);
    };
  }, [gameDetail.id, activePlayerIdx, bombExploded]);

  // Shiritori Word Checker
  const handleShiritoriSubmit = () => {
    const word = customWordInput.trim().toLowerCase();
    if (!word) return;
    if (shiritoriHistory.includes(word)) {
      triggerFeedback("Mot déjà utilisé ! ❌", 'danger');
      return;
    }

    if (shiritoriHistory.length > 0) {
      const prevWord = shiritoriHistory[shiritoriHistory.length - 1];
      const ending = prevWord.slice(-2);
      if (!word.startsWith(ending)) {
        triggerFeedback(`Le mot doit commencer par '${ending}' ! ❌`, 'danger');
        subtractLife(activePlayerName);
        return;
      }
    }

    setShiritoriHistory(prev => [...prev, word]);
    setCustomWordInput('');
    awardPoints(activePlayerName, 5);
    nextPlayer();
  };

  // Cadavre Exquis submit
  const handleCadavreSubmit = () => {
    const input = customWordInput.trim();
    if (!input) return;
    setStoryChain(prev => [...prev, input]);
    setCustomWordInput('');
    triggerFeedback(`Saisie validée pour ${activePlayerName} ! ✨`, 'success');
    if (storyChain.length >= activePlayers.length - 1) {
      // Game finished, reveal story
      setGamePhase('gameover');
    } else {
      nextPlayer();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl relative select-none max-w-xl mx-auto w-full text-slate-100 overflow-y-auto">
      
      {/* CARD TOP BAR */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="text-3xl">{gameDetail.logo}</span>
          <div>
            <h3 className="font-extrabold text-sm text-white uppercase tracking-tight">{gameDetail.title}</h3>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{gameDetail.category}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowRules(true)}
            className="bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 font-bold text-[10px] px-2.5 py-1.5 rounded-xl border border-indigo-500/20 uppercase transition-all flex items-center gap-1"
          >
            <HelpCircle className="w-3 h-3" />
            Règles
          </button>
          <button
            onClick={onFinished}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-[10px] px-3 py-1.5 rounded-xl border border-slate-700 uppercase"
          >
            Retour
          </button>
        </div>
      </div>

      {/* STATS HUD ROW */}
      <div className="grid grid-cols-2 gap-2 mb-4 bg-slate-950/40 p-2.5 rounded-2xl border border-slate-800">
        <div className="text-left">
          <span className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Tour de jeu</span>
          <span className="text-xs font-extrabold text-indigo-400 flex items-center gap-1.5 truncate">
            <span className="animate-ping w-1.5 h-1.5 rounded-full bg-indigo-500 block"></span>
            @{activePlayerName}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Scores & Vies</span>
          <div className="flex justify-end gap-2 text-[10px] font-bold">
            <span className="text-amber-400">⭐ {scores[activePlayerName] || 0} pts</span>
            <span className="text-rose-500">❤️ {lives[activePlayerName] ?? 3}</span>
          </div>
        </div>
      </div>

      {/* FEEDBACK BANNER */}
      <AnimatePresence>
        {feedbackMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-2.5 rounded-xl text-center text-xs font-bold mb-4 ${
              feedbackMsg.type === 'success' ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/20' :
              feedbackMsg.type === 'danger' ? 'bg-rose-950/80 text-rose-300 border border-rose-500/20' :
              'bg-indigo-950/80 text-indigo-300 border border-indigo-500/20'
            }`}
          >
            {feedbackMsg.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN PLAYABLE CANVAS */}
      <div className="flex-1 flex flex-col justify-center items-center py-4 relative min-h-[250px]">
        
        {/* =======================================
            TYPE 1: CARD CHOICE GAMEPLAY (A/B, ACTION/VERITY, CARDS)
            ======================================= */}
        {gameDetail.gameplayType === 'card-choice' && (
          <div className="w-full space-y-5 text-center">
            {gameDetail.id === 'action-verite' && !cardSelectedType && (
              <div className="space-y-4">
                <p className="text-xs text-slate-300">@{activePlayerName}, fais ton choix tragique :</p>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => handleAvCardSelect('verite')}
                    className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900 to-slate-900 border border-indigo-500/30 hover:border-indigo-500 hover:scale-105 active:scale-95 transition-all shadow-lg flex flex-col items-center gap-2"
                  >
                    <span className="text-3xl">🤫</span>
                    <span className="font-extrabold text-xs uppercase tracking-wider">Vérité</span>
                  </button>
                  <button
                    onClick={() => handleAvCardSelect('action')}
                    className="p-6 rounded-2xl bg-gradient-to-br from-rose-900 to-slate-900 border border-rose-500/30 hover:border-rose-500 hover:scale-105 active:scale-95 transition-all shadow-lg flex flex-col items-center gap-2"
                  >
                    <span className="text-3xl">🔥</span>
                    <span className="font-extrabold text-xs uppercase tracking-wider">Action</span>
                  </button>
                </div>
              </div>
            )}

            {/* Render selected Card */}
            {(currentCardContent || cardSelectedType) && (
              <motion.div
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-slate-950 to-neutral-900 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-4 max-w-sm mx-auto"
              >
                <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold">
                  {gameDetail.id === 'action-verite' ? `DÉFI : ${cardSelectedType?.toUpperCase()}` : "La Carte du Destin"}
                </span>

                {gameDetail.id === 'paranoia' && !revealedSecret ? (
                  <div className="py-6 space-y-3">
                    <p className="text-xs text-slate-400">La question est secrète. Regarde-la à l'abri des regards indiscrets :</p>
                    <button
                      onMouseDown={() => setRevealedSecret(true)}
                      onMouseUp={() => setRevealedSecret(false)}
                      onTouchStart={() => setRevealedSecret(true)}
                      onTouchEnd={() => setRevealedSecret(false)}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs px-6 py-3 rounded-xl uppercase active:scale-95 select-none"
                    >
                      Hold to Reveal (Maintenir pour voir) 👁️
                    </button>
                  </div>
                ) : (
                  <p className="text-sm font-bold leading-relaxed text-slate-100">
                    {gameDetail.id === 'tribunal-amis' 
                      ? `⚖️ @${currentCardContent?.accused} ${currentCardContent?.claim}`
                      : (currentCardContent?.a ? `Tu préfères :\nOption A : ${currentCardContent.a}\n\nou\n\nOption B : ${currentCardContent.b}` : currentCardContent)
                    }
                  </p>
                )}

                {/* Specific actions based on game type */}
                {gameDetail.id === 'action-verite' && (
                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <button
                      onClick={() => {
                        awardPoints(activePlayerName, 10);
                        loadNewRound();
                        nextPlayer();
                      }}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 rounded-xl uppercase"
                    >
                      Réussi ! (+10 pts)
                    </button>
                    <button
                      onClick={() => {
                        subtractLife(activePlayerName);
                        loadNewRound();
                        nextPlayer();
                      }}
                      className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs py-2.5 rounded-xl uppercase"
                    >
                      Refusé (Gage) 💔
                    </button>
                  </div>
                )}

                {gameDetail.id === 'je-nai-jamais' && (
                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <button
                      onClick={() => {
                        subtractLife(activePlayerName);
                        loadNewRound();
                        nextPlayer();
                      }}
                      className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs py-2.5 rounded-xl uppercase"
                    >
                      Déjà fait 🤭
                    </button>
                    <button
                      onClick={() => {
                        awardPoints(activePlayerName, 5);
                        loadNewRound();
                        nextPlayer();
                      }}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-2.5 rounded-xl uppercase border border-slate-700"
                    >
                      Jamais 😇
                    </button>
                  </div>
                )}

                {gameDetail.id === 'tu-preferes' && (
                  <div className="space-y-3 pt-4">
                    {Object.keys(hasVoted).length < activePlayers.length ? (
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => handleRegisterVote(activePlayerName, 'A')}
                          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 rounded-lg"
                        >
                          Option A 🅰️
                        </button>
                        <button
                          onClick={() => handleRegisterVote(activePlayerName, 'B')}
                          className="bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs py-2 rounded-lg"
                        >
                          Option B 🅱️
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2 text-left bg-slate-950 p-3 rounded-xl">
                        <span className="text-[10px] text-slate-500 font-black block uppercase mb-1">Résultats Globaux</span>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs"><span>Option A</span><span className="font-bold text-indigo-400">58%</span></div>
                          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden"><div className="bg-indigo-500 h-full w-[58%]"></div></div>
                        </div>
                        <div className="space-y-1 pt-2">
                          <div className="flex justify-between text-xs"><span>Option B</span><span className="font-bold text-pink-400">42%</span></div>
                          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden"><div className="bg-pink-500 h-full w-[42%]"></div></div>
                        </div>
                        <button
                          onClick={() => {
                            awardPoints(activePlayerName, 10);
                            loadNewRound();
                            nextPlayer();
                          }}
                          className="w-full text-center bg-slate-800 hover:bg-slate-700 text-white text-[10px] py-1.5 rounded-lg font-bold mt-2 uppercase"
                        >
                          Suivant
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {gameDetail.id === 'qui-pourrait' && (
                  <div className="pt-4 space-y-3">
                    <span className="text-xs text-slate-400 block">Désignez un joueur du groupe au signal !</span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {activePlayers.map(p => (
                        <button
                          key={p}
                          onClick={() => {
                            awardPoints(p, 10);
                            loadNewRound();
                            nextPlayer();
                          }}
                          className="bg-slate-800 hover:bg-slate-700 text-[10px] font-bold py-2 rounded-lg truncate border border-slate-700"
                        >
                          @{p}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {gameDetail.id === 'tribunal-amis' && (
                  <div className="pt-4 space-y-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => {
                          awardPoints(currentCardContent.accused, 5);
                          loadNewRound();
                          nextPlayer();
                        }}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-4 rounded-lg"
                      >
                        Innocent 🕊️
                      </button>
                      <button
                        onClick={() => {
                          subtractLife(currentCardContent.accused);
                          loadNewRound();
                          nextPlayer();
                        }}
                        className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs py-2 px-4 rounded-lg"
                      >
                        Coupable 🔨
                      </button>
                    </div>
                  </div>
                )}

                {gameDetail.id === 'paranoia' && revealedSecret && (
                  <div className="space-y-4 pt-4">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className={`w-14 h-14 rounded-full border border-slate-700 flex items-center justify-center text-xl font-bold ${
                        coinState === 'pile' ? 'bg-amber-500 text-white' : coinState === 'face' ? 'bg-slate-800 text-indigo-400' : 'bg-slate-900 animate-pulse'
                      }`}>
                        {coinState === 'pile' ? '🪙 Pile' : coinState === 'face' ? '🪙 Face' : '❔'}
                      </div>
                      <button
                        onClick={spinCoin}
                        disabled={coinState === 'spinning'}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg uppercase"
                      >
                        {coinState === 'spinning' ? 'Lancer de pièce...' : 'Lancer la pièce !'}
                      </button>
                    </div>
                    
                    {coinState !== 'idle' && coinState !== 'spinning' && (
                      <button
                        onClick={() => {
                          loadNewRound();
                          nextPlayer();
                        }}
                        className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs py-2 rounded-lg uppercase"
                      >
                        Continuer
                      </button>
                    )}
                  </div>
                )}

                {gameDetail.id === 'choix-chaud' && (
                  <div className="pt-4 space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => { awardPoints(activePlayerName, 10); loadNewRound(); nextPlayer(); }}
                        className="bg-emerald-600 text-white text-xs font-bold py-2 rounded-lg"
                      >
                        D'accord 👍
                      </button>
                      <button
                        onClick={() => { awardPoints(activePlayerName, 10); loadNewRound(); nextPlayer(); }}
                        className="bg-rose-600 text-white text-xs font-bold py-2 rounded-lg"
                      >
                        Pas d'accord 👎
                      </button>
                    </div>
                  </div>
                )}

                {gameDetail.id === 'iceberg' && (
                  <div className="space-y-3 pt-3">
                    <div className="flex justify-center gap-1 border-b border-slate-800 pb-2">
                      {(['surface', 'milieu', 'abysses'] as const).map(lvl => (
                        <button
                          key={lvl}
                          onClick={() => {
                            setActiveIcebergLevel(lvl);
                            setTimeout(() => loadNewRound(), 50);
                          }}
                          className={`text-[8px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md transition-all ${
                            activeIcebergLevel === lvl ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => { awardPoints(activePlayerName, 15); loadNewRound(); nextPlayer(); }}
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2 rounded-lg uppercase"
                    >
                      Suivant
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        )}

        {/* =======================================
            TYPE 2: SENSOR & INTERACTIVE ACTIONS
            ======================================= */}
        {gameDetail.gameplayType === 'sensor-action' && (
          <div className="w-full max-w-sm mx-auto text-center space-y-6">
            
            {/* LIE DETECTOR */}
            {gameDetail.id === 'detecteur-mensonges' && (
              <div className="space-y-4">
                <span className="text-xs text-slate-300 block">Pose ton doigt sur la zone de scan et réponds à la question :</span>
                <p className="text-sm font-bold text-indigo-400">
                  {gameDetail.presets?.[activePlayerIdx % (gameDetail.presets?.length || 1)] || "As-tu menti ce soir ?"}
                </p>

                <div className="flex flex-col items-center justify-center space-y-3">
                  <button
                    onMouseDown={startScanning}
                    onTouchStart={startScanning}
                    className={`w-28 h-28 rounded-full flex flex-col items-center justify-center border-4 relative transition-all shadow-lg active:scale-95 ${
                      isHoldingScanner ? 'border-indigo-500 bg-indigo-950 animate-pulse' : 'border-slate-800 bg-slate-950'
                    }`}
                  >
                    <span className="text-4xl">👆</span>
                    <span className="text-[8px] font-black uppercase tracking-wider text-slate-400 mt-1">Scanner</span>
                    
                    {isHoldingScanner && (
                      <div className="absolute inset-x-0 top-1/2 h-1 bg-indigo-500 animate-bounce"></div>
                    )}
                  </button>

                  {isHoldingScanner && (
                    <div className="w-32 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full" style={{ width: `${scannerProgress}%` }}></div>
                    </div>
                  )}

                  {scannerVerdict && (
                    <div className="space-y-2">
                      <span className="block text-sm font-black text-white bg-slate-800 px-4 py-2 rounded-xl border border-slate-700">
                        {scannerVerdict}
                      </span>
                      <button
                        onClick={() => { setScannerVerdict(null); loadNewRound(); nextPlayer(); }}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] px-3 py-1 rounded-lg uppercase"
                      >
                        Joueur Suivant
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SPIN THE BOTTLE */}
            {gameDetail.id === 'spin-bottle' && (
              <div className="space-y-5">
                <p className="text-xs text-slate-300">Fais tourner la bouteille pour désigner les deux victimes !</p>
                
                <div className="relative w-44 h-44 mx-auto flex items-center justify-center bg-slate-950 rounded-full border border-slate-800 shadow-inner">
                  {/* Surrounding players markers */}
                  {activePlayers.map((p, idx) => {
                    const angle = (idx * 360) / activePlayers.length;
                    return (
                      <span
                        key={p}
                        className="absolute text-[9px] font-bold text-slate-400 truncate w-14"
                        style={{
                          transform: `rotate(${angle}deg) translate(65px) rotate(-${angle}deg)`
                        }}
                      >
                        @{p}
                      </span>
                    );
                  })}

                  {/* Bottle pointer */}
                  <div
                    className="text-4xl transition-transform duration-1000 ease-out"
                    style={{
                      transform: `rotate(${bottleAngle}deg)`,
                    }}
                  >
                    🍾
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handleSpinBottle}
                    disabled={isSpinningBottle}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black px-6 py-2.5 rounded-xl uppercase shadow-md"
                  >
                    {isSpinningBottle ? "La bouteille tourne..." : "Lancer le spin ! 🍾"}
                  </button>

                  {bottleTargetPlayers.length > 0 && !isSpinningBottle && (
                    <div className="bg-indigo-950/40 border border-indigo-500/20 rounded-xl p-3 space-y-2">
                      <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest block">Action Commune !</span>
                      <p className="text-xs text-white">
                        <strong>@{bottleTargetPlayers[0]}</strong> et <strong>@{bottleTargetPlayers[1]}</strong> doivent :
                      </p>
                      <p className="text-xs italic text-indigo-300">
                        "{gameDetail.presets?.[Math.floor(Math.random() * (gameDetail.presets?.length || 1))] || "Raconter leur pire secret."}"
                      </p>
                      <div className="flex justify-center gap-2 pt-1">
                        <button
                          onClick={() => {
                            awardPoints(bottleTargetPlayers[0], 10);
                            awardPoints(bottleTargetPlayers[1], 10);
                            setBottleTargetPlayers([]);
                            loadNewRound();
                            nextPlayer();
                          }}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[9px] px-3 py-1.5 rounded-lg uppercase"
                        >
                          Défi Réussi
                        </button>
                        <button
                          onClick={() => {
                            subtractLife(bottleTargetPlayers[0]);
                            subtractLife(bottleTargetPlayers[1]);
                            setBottleTargetPlayers([]);
                            loadNewRound();
                            nextPlayer();
                          }}
                          className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-[9px] px-3 py-1.5 rounded-lg uppercase"
                        >
                          Échec
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* CLICKER BATTLE */}
            {gameDetail.id === 'clicker-battle' && (
              <div className="space-y-4">
                <span className="text-xs text-slate-300 block">Duel frénétique ! Joueur 1 (Haut) vs Joueur 2 (Bas)</span>
                
                <div className="w-full h-64 border border-slate-800 rounded-3xl overflow-hidden flex flex-col relative">
                  {/* Top Zone (Player 1) */}
                  <button
                    onClick={() => {
                      if (clickerActive) setClickerScores(prev => ({ ...prev, p1: prev.p1 + 1 }));
                    }}
                    disabled={!clickerActive}
                    className="flex-1 bg-indigo-950/60 hover:bg-indigo-900/60 active:bg-indigo-800/60 flex items-center justify-center text-white border-b border-slate-800"
                  >
                    <div className="text-center">
                      <span className="text-[9px] block text-indigo-300">@{activePlayers[0] || 'Joueur 1'}</span>
                      <span className="text-2xl font-black">{clickerScores.p1}</span>
                    </div>
                  </button>

                  {/* Bottom Zone (Player 2) */}
                  <button
                    onClick={() => {
                      if (clickerActive) setClickerScores(prev => ({ ...prev, p2: prev.p2 + 1 }));
                    }}
                    disabled={!clickerActive}
                    className="flex-1 bg-pink-950/60 hover:bg-pink-900/60 active:bg-pink-800/60 flex items-center justify-center text-white"
                  >
                    <div className="text-center">
                      <span className="text-[9px] block text-pink-300">@{activePlayers[1] || 'Joueur 2'}</span>
                      <span className="text-2xl font-black">{clickerScores.p2}</span>
                    </div>
                  </button>

                  {!clickerActive && clickerScores.p1 === 0 && clickerScores.p2 === 0 && (
                    <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-4">
                      <button
                        onClick={startClickerBattle}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-6 py-3 rounded-xl uppercase tracking-wider shadow-lg"
                      >
                        Prêt ? Lancer le combat ! ⚡
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* CHRONO PILE */}
            {gameDetail.id === 'chrono-pile' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-300">Arrête le chrono à exactement <span className="text-indigo-400 font-bold font-mono">7.000 secondes</span> !</p>
                
                <button
                  onClick={handleChronoTouch}
                  className={`w-full h-44 rounded-3xl flex flex-col items-center justify-center border-2 border-dashed transition-all relative outline-none ${
                    isChronoRunning ? 'bg-black border-red-500 animate-pulse' : 'bg-slate-950 border-slate-800 hover:border-indigo-500'
                  }`}
                >
                  <span className="text-5xl mb-2">{isChronoRunning ? "⏱️" : "▶️"}</span>
                  <span className="text-xs font-bold text-slate-300">
                    {isChronoRunning ? "Touchez pour arrêter le chrono !" : "Touchez pour démarrer !"}
                  </span>
                  {isChronoRunning && (
                    <span className="text-[9px] text-slate-500 uppercase font-black tracking-widest mt-2">Écran Masqué</span>
                  )}
                </button>

                {chronoResult !== null && (
                  <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1.5">
                    <span className="text-[9px] text-slate-500 uppercase block font-black">Résultat obtenu</span>
                    <span className="text-2xl font-black text-indigo-400 font-mono">{chronoResult.toFixed(3)}s</span>
                    <span className="block text-[10px] text-slate-400">
                      Écart : {Math.abs(chronoResult - 7).toFixed(3)}s
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* BOMBE A RETARDEMENT */}
            {gameDetail.id === 'bombe-retardement' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-300">Donne un mot sur le thème et passe l'appareil avant que ça n'explose !</p>
                
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
                  <span className="text-[9px] text-slate-500 uppercase font-black block mb-1">Thème Actif</span>
                  <span className="text-sm font-extrabold text-indigo-400">
                    {gameDetail.presets?.[activePlayerIdx % (gameDetail.presets?.length || 1)] || "Villes, Animaux, Plats, Marques"}
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center py-4 space-y-3">
                  <div className={`text-6xl ${bombExploded ? 'animate-bounce' : 'animate-pulse'}`}>
                    {bombExploded ? "💥" : "💣"}
                  </div>
                  {!bombExploded && (
                    <span className="text-xs font-bold font-mono text-red-400">
                      La mèche brûle silencieusement... 🔥
                    </span>
                  )}
                </div>

                {bombExploded ? (
                  <button
                    onClick={loadNewRound}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl text-xs uppercase"
                  >
                    Réamorcer une nouvelle bombe 🔄
                  </button>
                ) : (
                  <button
                    onClick={nextPlayer}
                    className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-xl text-xs uppercase shadow-md active:scale-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Passer la bombe !</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            {/* SIMON SEQUENCE / NINJA / CHASSE AUX OBJETS / SIGNAL FLASH / SECOUE MOI / DUEL REGARDS */}
            {gameDetail.id !== 'detecteur-mensonges' && gameDetail.id !== 'spin-bottle' && gameDetail.id !== 'clicker-battle' && gameDetail.id !== 'chrono-pile' && gameDetail.id !== 'bombe-retardement' && (
              <div className="p-6 bg-slate-950 border border-slate-800 rounded-3xl text-center space-y-4">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block">Défi interactif</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {gameDetail.rules}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      awardPoints(activePlayerName, 15);
                      loadNewRound();
                      nextPlayer();
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-6 py-2.5 rounded-xl uppercase"
                  >
                    Défi complété ! ✨
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* =======================================
            TYPE 3: ROLE SECRET & HIDDEN ACTIONS
            ======================================= */}
        {gameDetail.gameplayType === 'role-secret' && (
          <div className="w-full max-w-sm mx-auto text-center space-y-5">
            <p className="text-xs text-slate-300">Distribuez les rôles. Chaque joueur doit appuyer pour révéler sa carte secrète à l'abri des regards.</p>

            <div className="space-y-2">
              {activePlayers.map(p => {
                const isRevealed = secretRevealedPlayers[p];
                return (
                  <div
                    key={p}
                    className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between"
                  >
                    <span className="text-xs font-extrabold text-slate-300">@{p}</span>
                    <button
                      onClick={() => {
                        setSelectedSecretPlayerToReveal(p);
                        setRevealedSecret(true);
                      }}
                      className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-lg transition-all ${
                        isRevealed ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/20' : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                      }`}
                    >
                      {isRevealed ? "Consulté ✓" : "Révéler Rôle 👁️"}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Voting and Day/Night phases for Role Games */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3.5">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="text-[10px] text-slate-500 font-black uppercase">Phase de Jeu</span>
                <span className="bg-indigo-600/20 text-indigo-400 text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide">
                  DÉBATS & VOTE
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Débattez ensemble. Qui est l'imposteur ou l'intrus ?
              </p>

              <div className="grid grid-cols-2 gap-1.5 pt-1">
                {activePlayers.map(p => (
                  <button
                    key={p}
                    onClick={() => {
                      const isSpyOrChameleon = assignedRoles[p]?.includes('Espion') || assignedRoles[p]?.includes('Caméléon') || assignedRoles[p]?.includes('Infiltré');
                      if (isSpyOrChameleon) {
                        triggerFeedback(`Bravo ! @${p} était bien le coupable/suspect ! 🎉`, 'success');
                        awardPoints(activePlayerName, 20);
                      } else {
                        triggerFeedback(`Faux ! @${p} était innocent... 💔`, 'danger');
                        subtractLife(activePlayerName);
                      }
                      loadNewRound();
                      nextPlayer();
                    }}
                    className="bg-slate-800 hover:bg-slate-700 text-[10px] font-bold py-2 rounded-lg truncate border border-slate-700"
                  >
                    Voter contre @p
                  </button>
                ))}
              </div>
            </div>

            {/* Secret Card viewer overlay */}
            <AnimatePresence>
              {revealedSecret && selectedSecretPlayerToReveal && (
                <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[60] flex items-center justify-center p-4">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center space-y-5"
                  >
                    <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">
                      Carte Confidentielle de @{selectedSecretPlayerToReveal}
                    </span>

                    <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                      <span className="text-[10px] text-slate-500 uppercase font-black block">Votre Rôle</span>
                      <span className="text-xl font-black text-white block">
                        {assignedRoles[selectedSecretPlayerToReveal] || 'Innocent'}
                      </span>
                      {assignedWords[selectedSecretPlayerToReveal] && (
                        <div className="pt-2 border-t border-slate-900">
                          <span className="text-[9px] text-slate-500 uppercase font-black block">Mot ou Lieu Secret</span>
                          <span className="text-sm font-bold text-amber-400">
                            {assignedWords[selectedSecretPlayerToReveal]}
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="text-[10px] text-neutral-400 leading-relaxed">
                      Assurez-vous qu'aucun autre joueur ne regarde l'écran avant de fermer cette fenêtre !
                    </p>

                    <button
                      onClick={() => {
                        setSecretRevealedPlayers(prev => ({ ...prev, [selectedSecretPlayerToReveal!]: true }));
                        setRevealedSecret(false);
                        setSelectedSecretPlayerToReveal(null);
                      }}
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-2.5 rounded-xl text-xs uppercase transition-all"
                    >
                      J'ai mémorisé, fermer 🔒
                    </button>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* =======================================
            TYPE 4: WORD CREATIVE & LANGAGE
            ======================================= */}
        {gameDetail.gameplayType === 'word-creative' && (
          <div className="w-full max-w-sm mx-auto text-center space-y-4">
            
            {/* LE PETIT BAC */}
            {gameDetail.id === 'petit-bac' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                    <span className="text-[8px] text-slate-500 uppercase block font-black mb-1">Lettre Imposée</span>
                    <span className="text-4xl font-black text-indigo-400 font-mono">{currentLetter}</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex flex-col justify-center">
                    <span className="text-[8px] text-slate-500 uppercase block font-black mb-1">Catégorie</span>
                    <span className="text-xs font-extrabold text-white">{currentCategory}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Saisissez votre réponse..."
                    value={customWordInput}
                    onChange={(e) => setCustomWordInput(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs outline-none text-white focus:border-indigo-500"
                  />
                  <button
                    onClick={() => {
                      const ans = customWordInput.trim();
                      if (ans.toUpperCase().startsWith(currentLetter)) {
                        awardPoints(activePlayerName, 15);
                        loadNewRound();
                        nextPlayer();
                      } else {
                        triggerFeedback(`Faux ! Le mot doit commencer par la lettre ${currentLetter} ! ❌`, 'danger');
                      }
                      setCustomWordInput('');
                    }}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl text-xs uppercase"
                  >
                    Soumettre la réponse !
                  </button>
                </div>
              </div>
            )}

            {/* CADAVRE EXQUIS */}
            {gameDetail.id === 'cadavre-exquis' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-300">Construisez ensemble une phrase hilarante. Étape {storyChain.length + 1} !</p>
                
                {storyChain.length > 0 && (
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[10px] text-slate-400">
                    Dernier mot saisi par le précédent : <span className="text-white font-bold">"{storyChain[storyChain.length - 1].split(' ').pop()}"</span>
                  </div>
                )}

                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Écrivez la suite de l'histoire (1 à 3 mots)..."
                    value={customWordInput}
                    onChange={(e) => setCustomWordInput(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs outline-none text-white focus:border-indigo-500"
                  />
                  <button
                    onClick={handleCadavreSubmit}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl text-xs uppercase"
                  >
                    Valider mon étape ✓
                  </button>
                </div>

                {gamePhase === 'gameover' && (
                  <div className="bg-indigo-950/40 border border-indigo-500/20 p-4 rounded-2xl text-center space-y-3 mt-4">
                    <span className="text-xs font-black text-indigo-400 uppercase tracking-widest block">🎉 Chef d'Œuvre Terminé !</span>
                    <p className="text-sm font-extrabold italic text-white leading-relaxed">
                      "{storyChain.join(' ')}"
                    </p>
                    <button
                      onClick={() => { setStoryChain([]); setGamePhase('setup'); loadNewRound(); }}
                      className="bg-slate-800 text-slate-300 text-[10px] px-3 py-1.5 rounded-lg border border-slate-700 uppercase font-bold"
                    >
                      Rejouer 🔄
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* SHIRITORI / HISTOIRE SANS FIN / AUTRES MOTS */}
            {gameDetail.id === 'shiritori' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-300">
                  Shiritori : Écrivez un mot commençant par les <span className="text-indigo-400 font-bold">deux dernières lettres</span> du précédent !
                </p>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 h-28 overflow-y-auto space-y-1 text-left">
                  <span className="text-[8px] text-slate-500 font-black uppercase tracking-wider block">Fil de discussion</span>
                  {shiritoriHistory.map((w, idx) => (
                    <div key={idx} className="text-xs text-slate-300">
                      • {w} <span className="text-[10px] text-slate-500 font-mono">({w.slice(-2)})</span>
                    </div>
                  ))}
                  {shiritoriHistory.length === 0 && (
                    <div className="text-[10px] text-slate-500 animate-pulse text-center pt-4">Aucun mot proposé. Démarrez la suite !</div>
                  )}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Saisissez un mot valide..."
                    value={customWordInput}
                    onChange={(e) => setCustomWordInput(e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs outline-none text-white focus:border-indigo-500"
                  />
                  <button
                    onClick={handleShiritoriSubmit}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 rounded-xl uppercase"
                  >
                    Valider
                  </button>
                </div>
              </div>
            )}

            {gameDetail.id !== 'petit-bac' && gameDetail.id !== 'cadavre-exquis' && gameDetail.id !== 'shiritori' && (
              <div className="bg-slate-950 border border-slate-800 p-6 rounded-3xl space-y-4">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block">Défi Créatif</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {gameDetail.rules}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      awardPoints(activePlayerName, 15);
                      loadNewRound();
                      nextPlayer();
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-6 py-2.5 rounded-xl uppercase"
                  >
                    Validé par le groupe ! ✓
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* =======================================
            TYPE 5: QUIZ GENERAL & VRAI/FAUX
            ======================================= */}
        {gameDetail.gameplayType === 'quiz-general' && (
          <div className="w-full max-w-sm mx-auto text-center space-y-4">
            
            <div className="bg-slate-950 p-5 rounded-3xl border border-slate-800 space-y-3 shadow-lg">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-black block">Question culturelle</span>
              <p className="text-sm font-extrabold text-white leading-relaxed">
                {gameDetail.presets?.[currentQuizIndex]?.q || "Quelle est la capitale de l'Australie ?"}
              </p>

              {/* Multiple Options or Open Guess depending on quiz */}
              {gameDetail.presets?.[currentQuizIndex]?.o ? (
                <div className="grid grid-cols-2 gap-2 pt-2 text-left">
                  {gameDetail.presets[currentQuizIndex].o.map((opt: string) => {
                    const isCorrect = opt === gameDetail.presets[currentQuizIndex].a;
                    const isSelected = selectedQuizOption === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => {
                          if (quizAnswerChecked) return;
                          setSelectedQuizOption(opt);
                          setQuizAnswerChecked(true);
                          if (isCorrect) {
                            awardPoints(activePlayerName, 20);
                          } else {
                            subtractLife(activePlayerName);
                          }
                        }}
                        disabled={quizAnswerChecked}
                        className={`p-3 rounded-xl text-xs font-bold transition-all border flex items-center justify-between ${
                          quizAnswerChecked
                            ? isCorrect
                              ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/20'
                              : isSelected
                                ? 'bg-rose-950/80 text-rose-300 border-rose-500/20'
                                : 'bg-slate-900/40 text-slate-500 border-slate-800'
                            : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800 active:scale-98'
                        }`}
                      >
                        <span>{opt}</span>
                        {quizAnswerChecked && isCorrect && <span className="text-emerald-400 font-bold">✓</span>}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3 pt-2">
                  <input
                    type="text"
                    placeholder="Saisissez votre réponse..."
                    value={customWordInput}
                    onChange={(e) => setCustomWordInput(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-xs outline-none text-white focus:border-indigo-500 text-center"
                  />
                  <button
                    onClick={() => {
                      const ans = customWordInput.trim().toLowerCase();
                      const target = gameDetail.presets[currentQuizIndex].a.toLowerCase();
                      setQuizAnswerChecked(true);
                      if (ans === target) {
                        awardPoints(activePlayerName, 25);
                        triggerFeedback("Exact ! Vous gagnez +25 pts ! 🎉", 'success');
                      } else {
                        subtractLife(activePlayerName);
                        triggerFeedback(`Faux ! La bonne réponse était : ${gameDetail.presets[currentQuizIndex].a} ❌`, 'danger');
                      }
                      setCustomWordInput('');
                    }}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl text-xs uppercase"
                  >
                    Valider ma réponse
                  </button>
                </div>
              )}
            </div>

            {quizAnswerChecked && (
              <button
                onClick={() => {
                  loadNewRound();
                  nextPlayer();
                }}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl text-xs uppercase"
              >
                Question Suivante ⏭️
              </button>
            )}

          </div>
        )}

      </div>

      {/* FOOTER GAME CHRONICLE LOGS */}
      <div className="border-t border-slate-800 pt-3 mt-4">
        <span className="text-[9px] text-slate-500 uppercase font-black block mb-1.5">Journal de la partie</span>
        <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60 max-h-[80px] overflow-y-auto space-y-1">
          {gameLog.map((log, index) => (
            <div key={index} className="text-[10px] text-slate-400">
              {log}
            </div>
          ))}
        </div>
      </div>

      {/* RULES OVERLAY MODAL */}
      <AnimatePresence>
        {showRules && (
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
              className="bg-slate-900 border border-indigo-500/30 p-5 rounded-2xl max-w-sm w-full space-y-4 shadow-[0_0_30px_rgba(79,70,229,0.3)] text-left"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{gameDetail.logo}</span>
                  <div>
                    <h3 className="font-extrabold text-sm text-white uppercase tracking-tight">Consignes du jeu</h3>
                    <p className="text-[10px] text-indigo-400 font-bold uppercase">{gameDetail.title}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowRules(false)}
                  className="text-slate-400 hover:text-white font-bold text-lg px-2"
                >
                  ×
                </button>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-3.5 rounded-xl border border-slate-800 italic">
                  "{gameDetail.rules || gameDetail.description}"
                </p>
                
                <div className="bg-indigo-950/40 p-3 rounded-xl border border-indigo-500/10 space-y-1">
                  <span className="text-[9px] text-indigo-400 font-black uppercase tracking-wider block">Mécanique</span>
                  <p className="text-[10px] text-slate-400">
                    Catégorie: <span className="text-indigo-300 font-bold uppercase">{gameDetail.category}</span>. Jouez chacun votre tour et suivez les gages de soirée affichés à l'écran !
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowRules(false)}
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
