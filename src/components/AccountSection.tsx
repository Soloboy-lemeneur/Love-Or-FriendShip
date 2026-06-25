/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, ThemeType } from '../types';
import { LogOut, Save, ShieldAlert, Sparkles, User, Mail, Calendar, MapPin, Smile, Camera, Upload } from 'lucide-react';
import AvatarRenderer from './AvatarRenderer';
import AvatarBuilder from './AvatarBuilder';

interface AccountSectionProps {
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  existingUsers: string[];
  onDisconnect: () => void;
  currentTheme?: ThemeType;
}

export default function AccountSection({
  currentUser,
  setCurrentUser,
  existingUsers,
  onDisconnect,
  currentTheme,
}: AccountSectionProps) {
  const [isEditingAvatar, setIsEditingAvatar] = useState(false);
  // Input states initialized with current profile
  const [firstName, setFirstName] = useState(currentUser.firstName);
  const [lastName, setLastName] = useState(currentUser.lastName);
  const [pseudoName, setPseudoName] = useState(currentUser.pseudoName);
  const [email, setEmail] = useState(currentUser.email);
  const [bio, setBio] = useState(currentUser.bio || '');
  const [gender, setGender] = useState<'Homme' | 'Femme' | 'Autre' | ''>(currentUser.gender);
  const [birthDate, setBirthDate] = useState(currentUser.birthDate);
  const [birthPlace, setBirthPlace] = useState(currentUser.birthPlace);

  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleDirectImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setCurrentUser({
            ...currentUser,
            avatar: reader.result,
          });
          setStatusMsg({ type: 'success', text: 'Photo de profil mise à jour avec succès ! 📸' });
          setTimeout(() => setStatusMsg(null), 3000);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Mandatory checks
    if (!firstName || !lastName || !pseudoName || !email || !gender || !birthDate || !birthPlace) {
      setStatusMsg({ type: 'error', text: 'Veuillez remplir tous les champs obligatoires (marqués par *).' });
      return;
    }

    // 2. Uniqueness check if user changed their pseudo
    if (pseudoName.toLowerCase() !== currentUser.pseudoName.toLowerCase()) {
      const isTaken = existingUsers.some(u => u.toLowerCase() === pseudoName.trim().toLowerCase());
      if (isTaken) {
        setStatusMsg({ type: 'error', text: `Le pseudonyme "@${pseudoName}" est déjà utilisé par un autre joueur.` });
        return;
      }
    }

    // 3. Save
    const updatedUser: UserProfile = {
      ...currentUser,
      firstName,
      lastName,
      pseudoName: pseudoName.trim(),
      email: email.trim(),
      bio,
      gender,
      birthDate,
      birthPlace,
    };

    setCurrentUser(updatedUser);
    setStatusMsg({ type: 'success', text: 'Profil mis à jour avec succès ! ✨' });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  if (isEditingAvatar) {
    return (
      <div className="flex flex-col h-full p-4 overflow-y-auto select-none space-y-4">
        <div className="flex items-center justify-between shrink-0">
          <h2 className={`text-lg font-bold flex items-center gap-2 ${currentTheme === 'kinetic' ? 'text-white' : 'text-slate-800'}`}>
            <Sparkles className={`w-5 h-5 ${currentTheme === 'kinetic' ? 'text-kinetic-rose' : 'text-indigo-600'}`} />
            Créateur d'Avatar de la Tête aux Pieds
          </h2>
        </div>
        
        <AvatarBuilder
          initialAvatarString={currentUser.avatar}
          currentTheme={currentTheme}
          onCancel={() => setIsEditingAvatar(false)}
          onSave={(newAvatarStr) => {
            setCurrentUser({
              ...currentUser,
              avatar: newAvatarStr,
            });
            setIsEditingAvatar(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full p-4 overflow-y-auto select-none space-y-4">
      {/* HEADER SECTION */}
      <div className="flex items-center justify-between shrink-0">
        <h2 className={`text-lg font-bold flex items-center gap-2 ${currentTheme === 'kinetic' ? 'text-white' : 'text-slate-800'}`}>
          <User className={`w-5 h-5 ${currentTheme === 'kinetic' ? 'text-kinetic-cyan' : 'text-indigo-600'}`} />
          Mon Compte
        </h2>

        {/* LOGOUT BUTTON */}
        <button
          onClick={onDisconnect}
          className="text-xs bg-red-50 text-red-600 font-bold px-3 py-1.5 rounded-xl hover:bg-red-100 transition-colors flex items-center gap-1.5 active:scale-95"
        >
          <LogOut className="w-3.5 h-3.5" />
          Déconnexion
        </button>
      </div>

      {/* AVATAR BADGE */}
      <div className={`p-4 rounded-2xl flex items-center justify-between gap-3 shrink-0 transition-all ${
        currentTheme === 'kinetic'
          ? 'kinetic-glass border border-kinetic-rose/25 shadow-[0_0_15px_rgba(255,0,122,0.1)]'
          : 'bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100/50'
      }`}>
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative group shrink-0">
            <AvatarRenderer
              avatarString={currentUser.avatar || '🐱'}
              size="lg"
              mode="head"
              className="w-14 h-14 rounded-xl border border-white/10 shadow-md shrink-0"
            />
            <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl cursor-pointer text-white">
              <Camera className="w-5 h-5 animate-pulse" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleDirectImageUpload}
              />
            </label>
          </div>
          <div className="min-w-0">
            <h3 className={`font-bold text-sm truncate ${currentTheme === 'kinetic' ? 'text-white' : 'text-slate-800'}`}>
              {firstName} {lastName}
            </h3>
            <p className={`text-xs font-mono font-bold truncate ${currentTheme === 'kinetic' ? 'text-kinetic-cyan' : 'text-indigo-600'}`}>@{pseudoName}</p>
          </div>
        </div>

        <div className="flex gap-2 shrink-0">
          <label
            className={`text-[10px] font-black px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all active:scale-95 uppercase tracking-wider cursor-pointer ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-cyan hover:bg-kinetic-cyan/85 text-black shadow-md'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 shadow-sm border border-slate-200'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            Importer
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleDirectImageUpload}
            />
          </label>

          <button
            type="button"
            onClick={() => setIsEditingAvatar(true)}
            className={`text-[10px] font-black px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all active:scale-95 uppercase tracking-wider shrink-0 ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-rose hover:bg-kinetic-rose/85 text-white glow-btn-rose shadow-md'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Style
          </button>
        </div>
      </div>

      {/* COMPTEUR DE GAGES ET STATS */}
      <div className="grid grid-cols-2 gap-3 shrink-0">
        <div className={`p-3 rounded-2xl flex items-center justify-between transition-all ${
          currentTheme === 'kinetic'
            ? 'kinetic-glass border border-kinetic-rose/20 shadow-[0_0_15px_rgba(255,0,122,0.05)]'
            : 'bg-gradient-to-br from-indigo-50/55 to-indigo-100/30 border border-indigo-100/50 shadow-xs'
        }`}>
          <div>
            <span className={`text-[9px] font-bold uppercase tracking-wider block ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>Gages terminés</span>
            <span className={`text-base font-black font-mono ${currentTheme === 'kinetic' ? 'text-kinetic-rose' : 'text-indigo-600'}`}>{currentUser.completedDaresCount || 0}</span>
          </div>
          <span className="text-xl">🏆</span>
        </div>
        <div className={`p-3 rounded-2xl flex items-center justify-between transition-all ${
          currentTheme === 'kinetic'
            ? 'kinetic-glass border border-kinetic-cyan/20 shadow-[0_0_15px_rgba(0,219,233,0.05)]'
            : 'bg-gradient-to-br from-amber-50/55 to-amber-100/30 border border-amber-100/50 shadow-xs'
        }`}>
          <div>
            <span className={`text-[9px] font-bold uppercase tracking-wider block ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>Niveau Joueur</span>
            <span className={`text-base font-black font-mono ${currentTheme === 'kinetic' ? 'text-kinetic-cyan' : 'text-amber-600'}`}>
              Lv. {Math.max(1, Math.floor((currentUser.completedDaresCount || 0) / 3) + 1)}
            </span>
          </div>
          <span className="text-xl">⭐</span>
        </div>
      </div>
      
      {/* BADGES & RÉCOMPENSES */}
      <div className={`p-2.5 rounded-2xl shrink-0 transition-all ${
        currentTheme === 'kinetic'
          ? 'kinetic-glass border border-kinetic-rose/15'
          : 'bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/60'
      }`}>
        <span className={`text-[9px] font-bold uppercase tracking-wider block mb-1.5 ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>Badges & Succès</span>
        <div className="flex flex-wrap gap-2">
          {localStorage.getItem('jeux_mobile_pwa_installed') === 'true' ? (
            <div className={`font-bold text-[9px] px-2.5 py-1 rounded-lg flex items-center gap-1.5 animate-pulse ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-cyan text-black shadow-[0_0_10px_rgba(0,219,233,0.35)]'
                : 'bg-amber-500 text-white shadow-xs border border-amber-600/10'
            }`}>
              <span>🌟</span>
              <span>PIONNIER DE L'APP</span>
            </div>
          ) : (
            <div className={`font-bold text-[9px] px-2.5 py-1 rounded-lg flex items-center gap-1.5 border ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-dark/60 text-slate-500 border-kinetic-rose/10'
                : 'bg-slate-200/80 text-slate-400 border-slate-300/40'
            }`} title="Installez l'application pour débloquer ce badge">
              <span>🔒</span>
              <span>PIONNIER DE L'APP</span>
            </div>
          )}
          
          {(currentUser.completedDaresCount || 0) >= 5 ? (
            <div className={`font-bold text-[9px] px-2.5 py-1 rounded-lg flex items-center gap-1.5 ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-rose text-white shadow-[0_0_10px_rgba(255,0,122,0.35)] font-extrabold'
                : 'bg-indigo-600 text-white shadow-xs'
            }`}>
              <span>⚡</span>
              <span>DÉFIEUR D'ÉLITE</span>
            </div>
          ) : (
            <div className={`font-bold text-[9px] px-2.5 py-1 rounded-lg flex items-center gap-1.5 border ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-dark/60 text-slate-500 border-kinetic-rose/10'
                : 'bg-slate-200/80 text-slate-400 border-slate-300/40'
            }`} title="Complétez au moins 5 gages pour débloquer">
              <span>🔒</span>
              <span>DÉFIEUR D'ÉLITE</span>
            </div>
          )}
        </div>
      </div>

      {/* STATUS NOTIFICATIONS */}
      {statusMsg && (
        <div
          className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
            statusMsg.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-700'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* PROFILE DETAILS FORM */}
      <form onSubmit={handleSaveChanges} className="space-y-3 pb-6">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={`text-[10px] font-bold block mb-1 ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>
              Nom <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={`w-full px-3 py-2 text-xs rounded-xl outline-none transition-all ${
                currentTheme === 'kinetic'
                  ? 'bg-kinetic-dark border border-kinetic-rose/25 text-white focus:border-kinetic-cyan'
                  : 'bg-white border border-slate-200 text-slate-800 focus:border-indigo-500'
              }`}
            />
          </div>
          <div>
            <label className={`text-[10px] font-bold block mb-1 ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>
              Prénom <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={`w-full px-3 py-2 text-xs rounded-xl outline-none transition-all ${
                currentTheme === 'kinetic'
                  ? 'bg-kinetic-dark border border-kinetic-rose/25 text-white focus:border-kinetic-cyan'
                  : 'bg-white border border-slate-200 text-slate-800 focus:border-indigo-500'
              }`}
            />
          </div>
        </div>

        <div>
          <label className={`text-[10px] font-bold block mb-1 ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>
            Pseudo unique <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={pseudoName}
            onChange={(e) => setPseudoName(e.target.value)}
            className={`w-full px-3 py-2 text-xs rounded-xl outline-none transition-all font-semibold ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-dark border border-kinetic-rose/25 text-kinetic-cyan focus:border-kinetic-cyan'
                : 'bg-white border border-slate-200 text-slate-700 focus:border-indigo-500'
            }`}
          />
        </div>

        <div>
          <label className={`text-[10px] font-bold block mb-1 ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>
            Email de contact <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full px-3 py-2 text-xs rounded-xl outline-none transition-all ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-dark border border-kinetic-rose/25 text-white focus:border-kinetic-cyan'
                : 'bg-white border border-slate-200 text-slate-800 focus:border-indigo-500'
            }`}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={`text-[10px] font-bold block mb-1 ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>
              Sexe <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={gender}
              onChange={(e) => setGender(e.target.value as any)}
              className={`w-full px-3 py-2 text-xs rounded-xl outline-none transition-all ${
                currentTheme === 'kinetic'
                  ? 'bg-kinetic-dark border border-kinetic-rose/25 text-white focus:border-kinetic-cyan'
                  : 'bg-white border border-slate-200 text-slate-800 focus:border-indigo-500'
              }`}
            >
              <option value="" className={currentTheme === 'kinetic' ? 'bg-kinetic-bg text-white' : ''}>Sélectionner</option>
              <option value="Homme" className={currentTheme === 'kinetic' ? 'bg-kinetic-bg text-white' : ''}>Homme</option>
              <option value="Femme" className={currentTheme === 'kinetic' ? 'bg-kinetic-bg text-white' : ''}>Femme</option>
              <option value="Autre" className={currentTheme === 'kinetic' ? 'bg-kinetic-bg text-white' : ''}>Autre</option>
            </select>
          </div>
          <div>
            <label className={`text-[10px] font-bold block mb-1 ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>
              Date de Naissance <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              required
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className={`w-full px-3 py-2 text-xs rounded-xl outline-none transition-all ${
                currentTheme === 'kinetic'
                  ? 'bg-kinetic-dark border border-kinetic-rose/25 text-white focus:border-kinetic-cyan'
                  : 'bg-white border border-slate-200 text-slate-800 focus:border-indigo-500'
              }`}
            />
          </div>
        </div>

        <div>
          <label className={`text-[10px] font-bold block mb-1 ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>
            Lieu de Naissance <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={birthPlace}
            onChange={(e) => setBirthPlace(e.target.value)}
            className={`w-full px-3 py-2 text-xs rounded-xl outline-none transition-all ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-dark border border-kinetic-rose/25 text-white focus:border-kinetic-cyan'
                : 'bg-white border border-slate-200 text-slate-800 focus:border-indigo-500'
            }`}
          />
        </div>

        <div>
          <label className={`text-[10px] font-bold block mb-1 ${currentTheme === 'kinetic' ? 'text-slate-400' : 'text-slate-500'}`}>
            Biographie (Optionnelle)
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className={`w-full p-2.5 text-xs rounded-xl outline-none transition-all min-h-[60px] ${
              currentTheme === 'kinetic'
                ? 'bg-kinetic-dark border border-kinetic-rose/25 text-white focus:border-kinetic-cyan'
                : 'bg-white border border-slate-200 text-slate-800 focus:border-indigo-500'
            }`}
            placeholder="Écrivez une petite description de vous..."
          />
        </div>

        <button
          type="submit"
          className={`w-full text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 active:scale-95 ${
            currentTheme === 'kinetic'
              ? 'bg-kinetic-rose hover:bg-kinetic-rose/85 text-white glow-btn-rose shadow-md'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/10'
          }`}
        >
          <Save className="w-4 h-4" />
          Enregistrer les modifications
        </button>
      </form>
    </div>
  );
}
