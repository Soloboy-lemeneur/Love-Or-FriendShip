import React, { useState } from 'react';
import { 
  Share2, 
  Smartphone, 
  Sparkles, 
  Copy, 
  Check, 
  Heart, 
  MessageSquare, 
  Gamepad2, 
  Award, 
  ArrowRight, 
  Star, 
  CheckCircle, 
  Users, 
  Send, 
  TrendingUp, 
  Lock
} from 'lucide-react';
import { Game, FeedbackReview } from '../types';

interface ShowcaseWebsiteProps {
  onLaunchApp: () => void;
  onInstallPwa: () => void;
  pwaStatus: 'idle' | 'installing' | 'installed';
  games: Game[];
  reviews: FeedbackReview[];
}

export default function ShowcaseWebsite({
  onLaunchApp,
  onInstallPwa,
  pwaStatus,
  games,
  reviews
}: ShowcaseWebsiteProps) {
  const [copied, setCopied] = useState(false);
  const [selectedSharePlatform, setSelectedSharePlatform] = useState<string | null>(null);
  const [shareInputText, setShareInputText] = useState("Rejoins-moi sur Love Or Friendship pour s'amuser, s'envoyer des gages fous et chatter en direct ! 💖🎮");

  const siteUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(siteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareSimulate = (platform: string) => {
    setSelectedSharePlatform(platform);
    setTimeout(() => setSelectedSharePlatform(null), 3000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-4 space-y-12 select-none text-slate-200">
      
      {/* 1. HERO BANNER WITH BRANDING */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-900 via-[#130f1e] to-neutral-900 border border-neutral-800 p-8 md:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Background ambient light */}
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-pink-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex-1 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Portail Web Officiel • Love Or Friendship</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase leading-none text-white">
            Le Jeu Ultime de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-400">
              Gages, Défis & Connexions
            </span>
          </h2>

          <p className="text-sm md:text-base text-neutral-400 max-w-xl leading-relaxed">
            Trouvez de nouveaux partenaires, lancez-vous des gages personnalisés, chattez en direct et grimpez dans le classement. Un écosystème de jeu interactif sur smartphone et ordinateur !
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <button
              onClick={onLaunchApp}
              className="w-full sm:w-auto bg-gradient-to-r from-pink-600 via-rose-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white font-black px-8 py-4 rounded-2xl text-sm uppercase tracking-wider shadow-lg shadow-pink-500/10 hover:shadow-pink-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2.5 animate-bounce"
            >
              <Smartphone className="w-4 h-4 animate-pulse" />
              Lancer l'Application Mobile 📱
            </button>

            {pwaStatus !== 'installed' && (
              <button
                onClick={onInstallPwa}
                className="w-full sm:w-auto bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 text-neutral-300 font-bold px-6 py-4 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <span>⚡</span>
                Installer l'App (PWA)
              </button>
            )}
          </div>
        </div>

        {/* Beautiful Mockup Chassis Container */}
        <div className="relative shrink-0 flex items-center justify-center w-72 h-[480px]">
          {/* External shadow circle */}
          <div className="absolute inset-0 bg-indigo-500/5 rounded-full filter blur-2xl animate-pulse"></div>
          
          {/* Actual Mockup Phone previewing the App signup with cat */}
          <div className="w-[240px] h-[460px] bg-neutral-950 rounded-[2.5rem] border-[4px] border-neutral-800 relative shadow-2xl overflow-hidden flex flex-col justify-between">
            <div className="h-4 w-16 bg-neutral-900 rounded-b-xl mx-auto absolute top-0 left-1/2 -translate-x-1/2 z-50"></div>
            
            <div className="flex-1 flex flex-col justify-between p-4 pt-8 bg-gradient-to-b from-[#15102a] via-[#090714] to-[#120e24] text-center relative">
              <div className="w-14 h-14 bg-white/5 rounded-2xl border border-white/10 mx-auto flex items-center justify-center mb-1">
                <img 
                  src="/src/assets/images/app_logo_brand_1782386897298.jpg" 
                  alt="Brand"
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-[11px] font-black uppercase text-pink-500 tracking-wider">Love Or Friendship</h4>
              
              <div className="p-3 bg-neutral-900/60 rounded-xl border border-neutral-800 my-2 space-y-1">
                <div className="text-xl">🐱</div>
                <div className="text-[9px] text-indigo-400 font-bold">Compagnon Interactif</div>
                <p className="text-[8px] text-neutral-400 leading-tight">Le chat ferme les yeux lors de la saisie sécurisée !</p>
              </div>

              <div className="space-y-1.5">
                <div className="h-6 rounded-lg bg-neutral-900/90 border border-neutral-800 flex items-center px-2 text-[8px] text-neutral-400">
                  👤 Pseudo unique...
                </div>
                <div className="h-6 rounded-lg bg-neutral-900/90 border border-neutral-800 flex items-center px-2 text-[8px] text-neutral-400">
                  🔑 Mot de passe...
                </div>
                <button
                  onClick={onLaunchApp}
                  className="w-full h-6 rounded-lg bg-pink-600 text-white font-bold text-[8px] uppercase tracking-wider"
                >
                  S'inscrire et Jouer !
                </button>
              </div>

              <div className="mt-2 text-[7px] text-neutral-500">
                100% anonyme & sécurisé
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHARE & CO-OP CENTER (Partager le Site) */}
      <section className="bg-neutral-900/50 border border-neutral-800 rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400 border border-pink-500/20">
                <Share2 className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-bold text-white">Partager avec vos Amis ou Partenaire 🔗</h3>
            </div>
            <p className="text-xs text-neutral-400">
              Invitez votre partenaire ou vos amis à rejoindre la plateforme pour relever des défis ensemble !
            </p>
          </div>
          
          <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-full px-3 py-1 text-xs text-indigo-400 font-semibold flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            <span>+1000 partages aujourd'hui</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Share input field & clipboard copy */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold text-neutral-400 block">Votre message d'invitation personnalisé :</span>
            <div className="space-y-2">
              <textarea
                value={shareInputText}
                onChange={(e) => setShareInputText(e.target.value)}
                className="w-full h-24 bg-neutral-950/80 text-xs border border-neutral-800 rounded-xl p-3 text-neutral-300 focus:outline-none focus:border-indigo-500/40 focus:ring-1 focus:ring-indigo-500/40 transition-all resize-none"
                placeholder="Rédigez votre message d'invitation..."
              />
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex-1 h-10 px-3 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between text-xs text-neutral-400 select-all font-mono truncate">
                  {siteUrl}
                </div>
                
                <button
                  onClick={handleCopyLink}
                  className={`h-10 px-4 rounded-xl text-xs font-bold uppercase transition-all flex items-center justify-center gap-1.5 shrink-0 ${
                    copied
                      ? 'bg-green-500 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/10'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Lien Copié !
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copier le lien
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Social Platforms simulated share buttons */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold text-neutral-400 block">Partager instantanément sur vos réseaux :</span>
            
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => handleShareSimulate('WhatsApp')}
                className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/15 text-emerald-400 text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                💬 WhatsApp
              </button>
              
              <button
                onClick={() => handleShareSimulate('X / Twitter')}
                className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 hover:bg-sky-500/15 text-sky-400 text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                🐦 X / Twitter
              </button>
              
              <button
                onClick={() => handleShareSimulate('Telegram')}
                className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/15 text-cyan-400 text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                ✈ Telegram
              </button>
              
              <button
                onClick={() => handleShareSimulate('Messenger')}
                className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/15 text-blue-400 text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                ⚡ Messenger
              </button>
            </div>

            {selectedSharePlatform && (
              <div className="p-2.5 bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] text-center rounded-xl animate-fade-in">
                🚀 Redirection simulée vers <strong>{selectedSharePlatform}</strong> avec succès !
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 3. CORE GAMES COLLECTION OVERVIEW */}
      <section className="space-y-6">
        <div className="text-center md:text-left space-y-1">
          <h3 className="text-xl font-bold text-white uppercase tracking-tight">Découvrez les Jeux de la Plateforme 🎮</h3>
          <p className="text-xs text-neutral-400">
            Une sélection de jeux d'arcade et de réflexion spécialement conçus pour s'amuser à deux ou en solo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {games.slice(0, 8).map((game) => (
            <div 
              key={game.id} 
              className="bg-neutral-900 border border-neutral-800 hover:border-neutral-700/80 rounded-2xl p-4 flex flex-col justify-between transition-all hover:shadow-lg relative overflow-hidden group"
            >
              <span className="absolute top-3 right-3 bg-indigo-500/10 text-indigo-400 text-[9px] font-black px-2 py-0.5 rounded-full border border-indigo-500/20">
                {game.category}
              </span>

              <div className="space-y-3">
                <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center text-xl shadow-inner border border-indigo-500/20">
                  {game.logo}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-white group-hover:text-pink-400 transition-colors">{game.title}</h4>
                  <p className="text-[10px] text-neutral-400 leading-relaxed line-clamp-2">{game.description}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-800/60 flex items-center justify-between text-[10px]">
                <span className="text-neutral-500">Popularité : <strong className="text-neutral-300">{game.hearts} ❤️</strong></span>
                <button
                  onClick={onLaunchApp}
                  className="text-pink-500 font-bold hover:text-pink-400 flex items-center gap-1"
                >
                  Lancer
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. KEY APP FEATURES ACCORDION / HIGHLIGHTS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-neutral-900/30 border border-neutral-800/80 rounded-2xl p-5 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center text-lg border border-pink-500/20">
            🎭
          </div>
          <h4 className="font-bold text-sm text-white">Gages & Vérités Fous</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Envoyez des défis mystères et des gages épicés à vos amis et suivez leur complétion directement sur l'application mobile.
          </p>
        </div>

        <div className="bg-neutral-900/30 border border-neutral-800/80 rounded-2xl p-5 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center text-lg border border-indigo-500/20">
            💬
          </div>
          <h4 className="font-bold text-sm text-white">Discussions Intuitives</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Messagerie cryptée et anonyme pour échanger en temps réel de nouveaux défis et planifier vos sessions de jeux ensemble.
          </p>
        </div>

        <div className="bg-neutral-900/30 border border-neutral-800/80 rounded-2xl p-5 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-lg border border-amber-500/20">
            👑
          </div>
          <h4 className="font-bold text-sm text-white">Classements des Légendes</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Accumulez des points, complétez des gages, et hissez-vous au sommet du tableau d'honneur communautaire de Love Or Friendship.
          </p>
        </div>

      </section>

      {/* 5. VISUAL REVIEWS FEEDBACK TESTIMONIALS */}
      <section className="bg-[#120f1e]/40 border border-indigo-950/40 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="text-center space-y-1">
          <div className="flex items-center justify-center gap-1 text-amber-400">
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
            <Star className="w-4 h-4 fill-amber-400" />
          </div>
          <h3 className="text-lg font-black text-white uppercase tracking-wider">Ce que disent nos joueurs ⭐</h3>
          <p className="text-[11px] text-neutral-400">
            Rejoignez une communauté active de joueurs passionnés par les défis interactifs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((rev) => (
            <div key={rev.id} className="bg-neutral-900/60 rounded-2xl p-4 border border-neutral-800/80 space-y-2 text-left">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{rev.userPseudo}</span>
                <span className="text-[10px] text-neutral-500">{new Date(rev.timestamp).toLocaleDateString()}</span>
              </div>
              <div className="flex text-amber-500">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-500" />
                ))}
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">"{rev.content}"</p>
              
              {rev.adminReply && (
                <div className="mt-3 p-2.5 bg-indigo-500/5 rounded-xl border border-indigo-500/10 text-[10px] text-indigo-300">
                  <span className="font-bold text-indigo-400">Réponse de l'équipe :</span> {rev.adminReply}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER OF LANDING PAGE */}
      <footer className="text-center py-6 border-t border-neutral-900 text-xs text-neutral-500 space-y-2">
        <p>© 2026 Love Or Friendship. Tous droits réservés.</p>
        <p className="text-[10px]">
          Conçu pour le partage et l'amusement responsable. Vos données restent stockées localement sur votre appareil.
        </p>
      </footer>

    </div>
  );
}
