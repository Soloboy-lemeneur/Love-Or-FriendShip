/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect } from 'react';
import { UserProfile } from '../types';
import KittenCompanion from './KittenCompanion';
import { User, Mail, ShieldAlert, Sparkles, Wand2, RefreshCw } from 'lucide-react';
import AvatarBuilder from './AvatarBuilder';

interface RegistrationFlowProps {
  onComplete: (user: UserProfile) => void;
  existingUsers: string[];
}

// Beautiful avatar options to choose from
const AVATAR_PRESETS = [
  '🐶', '🐱', '🦊', '🦁', '🐵', '🐼', '🐨', '🐯',
  '🐙', '🦄', '🧙‍♂️', '🥷', '👩‍🚀', '👾', '🤖', '👑'
];

const BACKGROUND_GRADIENTS = [
  'bg-gradient-to-br from-indigo-500 to-purple-600',
  'bg-gradient-to-br from-pink-500 to-rose-600',
  'bg-gradient-to-br from-amber-500 to-orange-600',
  'bg-gradient-to-br from-emerald-500 to-teal-600',
  'bg-gradient-to-br from-cyan-500 to-blue-600',
  'bg-gradient-to-br from-slate-700 to-slate-900',
];

export default function RegistrationFlow({ onComplete, existingUsers }: RegistrationFlowProps) {
  // Navigation states: 'onboarding-intro' | 'fields' | 'pseudo' | 'welcome' | 'avatar'
  const [step, setStep] = useState<'onboarding-intro' | 'fields' | 'pseudo' | 'welcome' | 'avatar'>('onboarding-intro');
  const [isLogin, setIsLogin] = useState(false); // True if user is logging in instead of signing up

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pseudoName, setPseudoName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState<'Homme' | 'Femme' | 'Autre' | ''>('');
  const [birthDate, setBirthDate] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [bio, setBio] = useState('');

  // Avatar customization states
  const [selectedAvatar, setSelectedAvatar] = useState('🐱');
  const [selectedBg, setSelectedBg] = useState(BACKGROUND_GRADIENTS[0]);

  // UI state
  const [errorMsg, setErrorMsg] = useState('');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [inputsRevealed, setInputsRevealed] = useState(false);
  const [kittenState, setKittenState] = useState<'walk-in' | 'watching' | 'covering-eyes' | 'welcome' | 'happy' | 'idle'>('walk-in');
  const [kittenBubble, setKittenBubble] = useState<string | undefined>('Bonjour ! 👋 Laisse-moi te guider.');

  // For the escaping button on incomplete connection form
  const [btnTranslate, setBtnTranslate] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Initial animation: Kitten walking and touching the corner
  useEffect(() => {
    if (step === 'onboarding-intro') {
      // Step A: Kitten walks in
      setKittenState('walk-in');
      setKittenBubble('Je marche vers le cadre... 🐾');

      const timer1 = setTimeout(() => {
        setKittenBubble("Et hop ! J'ai touché l'angle inférieur droit ! ✨");
        setInputsRevealed(true);
        setStep('fields');
        setKittenState('watching');
      }, 3500);

      return () => clearTimeout(timer1);
    }
  }, [step]);

  // Update kitten state on input focus changes
  useEffect(() => {
    if (step === 'fields') {
      if (focusedField === 'password') {
        setKittenState('covering-eyes');
        setKittenBubble('Hihi ! Je cache mes yeux ! 🙈');
      } else if (focusedField === 'email') {
        setKittenState('watching');
        setKittenBubble("C'est ton adresse email ? Super ! 📧");
      } else if (focusedField) {
        setKittenState('watching');
        setKittenBubble('Je regarde attentivement... 👀');
      } else {
        setKittenState('watching');
        setKittenBubble('Remplis tes informations ! 😊');
      }
    }
  }, [focusedField, step]);

  // Handle username check
  const handleNextToPseudo = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      // In login mode, check if credentials look filled
      if (!email || !password) {
        setErrorMsg('Veuillez remplir toutes les informations de connexion.');
        return;
      }
      // Simulate successful connection with a default profile
      const dummyUser: UserProfile = {
        id: `user-${Date.now()}`,
        firstName: 'Joueur',
        lastName: 'Connecté',
        pseudoName: email.split('@')[0] || 'Joueur1',
        email: email,
        gender: 'Homme',
        birthDate: '1998-05-12',
        birthPlace: 'Paris',
        avatar: '🦊',
      };
      onComplete(dummyUser);
    } else {
      // Sign-up: check mandatory basic fields
      if (!email || !password || !firstName || !lastName || !gender || !birthDate || !birthPlace) {
        setErrorMsg('Veuillez renseigner tous les champs obligatoires.');
        return;
      }
      setErrorMsg('');
      setStep('pseudo');
      setKittenState('happy');
      setKittenBubble('Choisissez maintenant votre pseudonyme unique ! 🏷️');
    }
  };

  const checkPseudoUniqueness = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPseudo = pseudoName.trim().toLowerCase();
    if (!cleanPseudo) {
      setErrorMsg('Veuillez saisir un pseudo.');
      return;
    }

    const isTaken = existingUsers.some(u => u.toLowerCase() === cleanPseudo);
    if (isTaken) {
      setErrorMsg(`Le pseudo "${pseudoName}" est déjà pris par un autre joueur ! 🛑`);
      setKittenBubble('Oups ! Trouve un autre pseudo unique ! 🙀');
      return;
    }

    setErrorMsg('');
    setStep('welcome');
    setKittenState('welcome');
    setKittenBubble('Bienvenue parmi nous ! 💖');
  };

  // Escaping button code for invalid connection fields
  const handleButtonHoverOrClick = () => {
    if (isLogin && (!email.includes('@') || password.length < 4)) {
      // Choose random translations to "escape" the mouse or pointer
      const randomX = (Math.random() - 0.5) * 160; // moves up to 80px left or right
      const randomY = (Math.random() - 0.5) * 100 - 30; // moves up or down
      setBtnTranslate({ x: randomX, y: randomY });
      setKittenBubble('Remplis bien les informations sinon je m\'enfuis ! 😜');
    } else {
      setBtnTranslate({ x: 0, y: 0 });
    }
  };

  const handleFinishOnboarding = () => {
    const finalProfile: UserProfile = {
      id: `user-${Date.now()}`,
      firstName,
      lastName,
      pseudoName,
      email,
      bio,
      gender,
      birthDate,
      birthPlace,
      avatar: selectedAvatar,
    };
    onComplete(finalProfile);
  };

  const generateRandomProfile = () => {
    const firstNames = ['Lucas', 'Emma', 'Koffi', 'Amélie', 'Karim', 'Yuki', 'Sven', 'Tariq'];
    const lastNames = ['Dupont', 'Koffi', 'Müller', 'Sato', 'Smith', 'Traoré', 'Gomez'];
    const bios = ['Passionné de jeux rétro 🎮', 'Compétiteur solo et en team 🏆', 'Ici pour le plaisir ! ✨', 'Toujours prêt pour un gage 💥'];
    const places = ['Lomé', 'Paris', 'Abidjan', 'Tokyo', 'Montréal', 'Dakar'];

    const randFirst = firstNames[Math.floor(Math.random() * firstNames.length)];
    const randLast = lastNames[Math.floor(Math.random() * lastNames.length)];
    const randBio = bios[Math.floor(Math.random() * bios.length)];
    const randPlace = places[Math.floor(Math.random() * places.length)];

    setFirstName(randFirst);
    setLastName(randLast);
    setGender(Math.random() > 0.5 ? 'Homme' : 'Femme');
    setBirthDate('2000-01-01');
    setBirthPlace(randPlace);
    setBio(randBio);
    setKittenBubble('Hop ! Remplissage magique ! 🪄✨');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-full p-4 relative overflow-hidden">
      {/* BACKGROUND GRAPHIC ACCENTS */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-75"></div>

      {/* Intro animation sequence (kitten walking into the screen) */}
      {step === 'onboarding-intro' && (
        <div className="text-center flex flex-col items-center max-w-sm">
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 3.5, ease: 'easeOut' }}
            className="mb-8"
          >
            <KittenCompanion state="walk-in" bubbleMessage={kittenBubble} />
          </motion.div>
          <img
            src="/src/assets/images/app_logo_brand_1782386897298.jpg"
            alt="Logo Love or Friendship"
            className="w-48 h-auto mx-auto mb-4 rounded-2xl shadow-md border border-slate-100"
            referrerPolicy="no-referrer"
          />
          <h1 className="text-xl font-black text-slate-800 tracking-tight font-sans uppercase">
            Love Or Friendship
          </h1>
          <p className="text-xs text-slate-400 mt-2">
            Préparation de votre univers de divertissement...
          </p>
        </div>
      )}

      {/* Main card steps */}
      {step !== 'onboarding-intro' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-slate-100 p-6 flex flex-col relative"
        >
          {/* Kitten Position at the top-left of the box */}
          <div className="absolute -top-12 -left-2 z-20">
            <KittenCompanion
              state={kittenState}
              inputTextLength={
                focusedField === 'email'
                  ? email.length
                  : focusedField === 'pseudo'
                  ? pseudoName.length
                  : focusedField === 'firstName'
                  ? firstName.length
                  : 0
              }
              bubbleMessage={kittenBubble}
            />
          </div>

          <div className="text-center mb-4 pt-6 flex flex-col items-center">
            <img
              src="/src/assets/images/app_logo_brand_1782386897298.jpg"
              alt="Logo Love or Friendship"
              className="w-24 h-auto rounded-xl shadow-xs border border-slate-100 mb-2"
              referrerPolicy="no-referrer"
            />
            <h2 className="text-lg font-black text-slate-800 uppercase tracking-tight">
              {isLogin ? 'Connexion' : 'Inscription par mail'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {isLogin ? 'Retrouvez vos scores et vos amis' : 'Rejoignez la plus grande arène de jeux'}
            </p>
          </div>

          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 text-red-600 text-xs p-3 rounded-xl flex items-start gap-2 mb-4 border border-red-100"
            >
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {/* Form Switcher */}
          {step === 'fields' && (
            <div className="flex bg-slate-100 p-1 rounded-xl mb-4">
              <button
                type="button"
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  !isLogin ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
                onClick={() => {
                  setIsLogin(false);
                  setErrorMsg('');
                }}
              >
                Créer un compte
              </button>
              <button
                type="button"
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  isLogin ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
                onClick={() => {
                  setIsLogin(true);
                  setErrorMsg('');
                }}
              >
                Se connecter
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 'fields' && (
              <motion.form
                key={isLogin ? 'login' : 'register'}
                initial={{ opacity: 0, x: isLogin ? 10 : -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isLogin ? -10 : 10 }}
                onSubmit={handleNextToPseudo}
                className="space-y-3.5"
              >
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">
                    Adresse Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="nom@exemple.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">
                    Mot de passe <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    minLength={4}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>

                {!isLogin && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-slate-500 block mb-1">
                          Nom <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: Koffi"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          onFocus={() => setFocusedField('lastName')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-500 block mb-1">
                          Prénom <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: Amen"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          onFocus={() => setFocusedField('firstName')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-slate-500 block mb-1">
                          Genre <span className="text-red-500">*</span>
                        </label>
                        <select
                          required
                          value={gender}
                          onChange={(e) => setGender(e.target.value as any)}
                          className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none"
                        >
                          <option value="">Sélectionner</option>
                          <option value="Homme">Homme</option>
                          <option value="Femme">Femme</option>
                          <option value="Autre">Autre</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-500 block mb-1">
                          Date de Naissance <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          required
                          value={birthDate}
                          onChange={(e) => setBirthDate(e.target.value)}
                          className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-500 block mb-1">
                        Lieu de Naissance <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Lomé, Togo"
                        value={birthPlace}
                        onChange={(e) => setBirthPlace(e.target.value)}
                        className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none"
                      />
                    </div>

                    <div className="flex gap-2 justify-end pt-1">
                      <button
                        type="button"
                        onClick={generateRandomProfile}
                        className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors flex items-center gap-1"
                      >
                        <Wand2 className="w-3.5 h-3.5" />
                        Aide Magique
                      </button>
                    </div>
                  </>
                )}

                {/* Next/Connect Button */}
                <div className="relative pt-4 h-14">
                  <motion.button
                    ref={buttonRef}
                    type="submit"
                    style={{
                      transform: isLogin ? `translate(${btnTranslate.x}px, ${btnTranslate.y}px)` : 'none',
                    }}
                    onMouseEnter={handleButtonHoverOrClick}
                    onClick={handleButtonHoverOrClick}
                    className="absolute inset-x-0 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 transition-colors text-sm"
                  >
                    {isLogin ? 'Se connecter' : 'Suivant'}
                  </motion.button>
                </div>
              </motion.form>
            )}

            {step === 'pseudo' && (
              <motion.form
                key="pseudo"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={checkPseudoUniqueness}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">
                    Choisissez votre Pseudo-name <span className="text-red-500">*</span>
                  </label>
                  <p className="text-[11px] text-slate-400 mb-2">
                    Il sera visible par les autres joueurs et doit être unique.
                  </p>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: Ok.koff"
                      value={pseudoName}
                      onChange={(e) => setPseudoName(e.target.value)}
                      onFocus={() => setFocusedField('pseudo')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl shadow-lg transition-colors text-sm"
                >
                  Suivant
                </button>
              </motion.form>
            )}

            {step === 'welcome' && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-4 space-y-4"
              >
                <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100/50">
                  <p className="text-base font-bold text-slate-800 tracking-tight leading-relaxed">
                    « Bienvenu, dans l'univers du plaisir, Nous vous souhaitons une bonne aventure »
                  </p>
                </div>

                <div className="text-xs text-slate-400">
                  Votre compte <span className="font-semibold text-slate-600">@{pseudoName}</span> a été créé avec succès !
                </div>

                <button
                  type="button"
                  onClick={() => setStep('avatar')}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl shadow-lg transition-colors text-sm flex items-center justify-center gap-1.5"
                >
                  Personnaliser mon Avatar
                  <Sparkles className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 'avatar' && (
              <motion.div
                key="avatar"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="text-center">
                  <h3 className="text-sm font-black text-indigo-600 uppercase tracking-wider flex items-center justify-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                    Crée ton Avatar de la Tête aux Pieds
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Customise ta coiffure, tes vêtements tendance et tes accessoires !
                  </p>
                </div>

                <AvatarBuilder
                  initialAvatarString={selectedAvatar}
                  onSave={(newAvatarStr) => {
                    setSelectedAvatar(newAvatarStr);
                    // Add a tiny success indicator or auto-scroll
                  }}
                  currentTheme="clair"
                />

                <div className="pt-2">
                  <label className="text-xs font-semibold text-slate-500 block mb-1">
                    Biographie (facultative)
                  </label>
                  <textarea
                    placeholder="Parlez-nous de vous..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none min-h-[40px] max-h-[80px]"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleFinishOnboarding}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs py-2 rounded-xl font-medium transition-all active:scale-95"
                  >
                    Passer pour l'instant
                  </button>
                  <button
                    type="button"
                    onClick={handleFinishOnboarding}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs py-2 rounded-xl font-bold transition-all shadow-md active:scale-95"
                  >
                    C'est parti ! 🚀
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
