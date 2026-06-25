/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import React, { useState } from 'react';
import { FeedbackReview, UserProfile } from '../types';
import { Shield, MessageSquare, Reply, Users, Star, ArrowLeft, Trash } from 'lucide-react';
import AvatarRenderer from './AvatarRenderer';

interface AdminSectionProps {
  reviews: FeedbackReview[];
  setReviews: React.Dispatch<React.SetStateAction<FeedbackReview[]>>;
  usersList: UserProfile[];
  onClose: () => void;
}

export default function AdminSection({
  reviews,
  setReviews,
  usersList,
  onClose,
}: AdminSectionProps) {
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const handlePostReply = (reviewId: string) => {
    const text = replyText[reviewId];
    if (!text || !text.trim()) return;

    setReviews((prev) =>
      prev.map((rev) =>
        rev.id === reviewId
          ? {
              ...rev,
              adminReply: text.trim(),
              replyTimestamp: new Date(),
            }
          : rev
      )
    );

    // Clear active reply input for this review
    setReplyText((prev) => ({
      ...prev,
      [reviewId]: '',
    }));

    alert('Votre réponse d\'administrateur a été enregistrée et envoyée à l\'utilisateur !');
  };

  const handleDeleteReview = (reviewId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet avis ?')) {
      setReviews((prev) => prev.filter((rev) => rev.id !== reviewId));
    }
  };

  return (
    <div className="absolute inset-0 bg-slate-900 text-slate-100 z-40 flex flex-col p-4 overflow-y-auto select-none">
      {/* ADMIN HEADER */}
      <header className="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-400" />
          <div>
            <h2 className="font-bold text-sm tracking-tight">Console Administrateur</h2>
            <p className="text-[10px] text-slate-400">Gérez les avis et inspectez les joueurs</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-1.5 rounded-xl transition-all"
        >
          Retour à l'appli
        </button>
      </header>

      {/* DASHBOARD STATS CARD */}
      <div className="grid grid-cols-2 gap-3.5 my-4">
        <div className="bg-slate-800 p-3.5 rounded-2xl border border-slate-700/50">
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Total Joueurs</span>
          <span className="text-xl font-bold font-mono text-indigo-400">{usersList.length}</span>
        </div>
        <div className="bg-slate-800 p-3.5 rounded-2xl border border-slate-700/50">
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Avis Reçus</span>
          <span className="text-xl font-bold font-mono text-amber-400">{reviews.length}</span>
        </div>
      </div>

      {/* DETAILED VIEWS */}
      <div className="space-y-6">
        {/* AVIS MANAGEMENT */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-indigo-400" />
            Réponses aux Avis des Utilisateurs ({reviews.length})
          </h3>

          <div className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-slate-800 p-4 rounded-2xl border border-slate-700/50 space-y-3 relative overflow-hidden"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-xs text-indigo-300">@{rev.userPseudo}</span>
                    <span className="text-[9px] text-slate-500 block">{rev.email}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div className="flex gap-0.5 text-xs">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={i < rev.rating ? 'text-amber-400' : 'text-slate-600'}>
                          ⭐
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => handleDeleteReview(rev.id)}
                      className="text-red-400 hover:text-red-500 p-1"
                      title="Supprimer l'avis"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-200 bg-slate-900/40 p-2.5 rounded-xl border border-slate-700/20 italic">
                  "{rev.content}"
                </p>

                {/* EXISTING ADMIN REPLY */}
                {rev.adminReply ? (
                  <div className="bg-indigo-950/40 border border-indigo-500/10 p-3 rounded-xl space-y-1">
                    <span className="text-[9px] text-indigo-400 font-bold block">✓ Réponse Administrateur postée :</span>
                    <p className="text-xs text-indigo-200">{rev.adminReply}</p>
                  </div>
                ) : (
                  /* TYPE NEW REPLY FORM */
                  <div className="space-y-2 pt-1">
                    <label className="text-[10px] text-slate-400 font-semibold block">Rédiger une réponse d'administrateur</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Merci pour votre avis ! Nous y travaillons..."
                        value={replyText[rev.id] || ''}
                        onChange={(e) =>
                          setReplyText((prev) => ({
                            ...prev,
                            [rev.id]: e.target.value,
                          }))
                        }
                        className="flex-1 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-xs outline-none focus:border-indigo-400"
                      />
                      <button
                        onClick={() => handlePostReply(rev.id)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 shrink-0"
                      >
                        <Reply className="w-3.5 h-3.5" />
                        Répondre
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {reviews.length === 0 && (
              <p className="text-xs text-slate-500 text-center py-6 border border-dashed border-slate-800 rounded-2xl">
                Aucun avis utilisateur reçu pour le moment.
              </p>
            )}
          </div>
        </div>

        {/* REGISTERED PLAYERS COMMUNITY LIST */}
        <div className="border-t border-slate-800 pt-5">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-indigo-400" />
            Liste complète des Joueurs inscrits ({usersList.length})
          </h3>

          <div className="space-y-2 max-h-56 overflow-y-auto bg-slate-800/30 p-2 rounded-2xl border border-slate-800/50">
            {usersList.map((usr) => (
              <div
                key={usr.id}
                className="p-3 bg-slate-800 rounded-xl flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <AvatarRenderer
                    avatarString={usr.avatar}
                    size="xs"
                    mode="head"
                    className="w-8 h-8 rounded-lg"
                  />
                  <div>
                    <h4 className="font-bold text-slate-200">
                      {usr.firstName} {usr.lastName}
                    </h4>
                    <span className="text-[10px] text-indigo-400 font-semibold block">@{usr.pseudoName}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">{usr.email}</span>
                  <span className="text-[9px] text-slate-500">{usr.gender} • Nés à {usr.birthPlace}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
