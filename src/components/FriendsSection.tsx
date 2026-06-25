/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { FriendSuggestion, ChatGroup } from '../types';
import { Search, Heart, UserPlus, UserCheck, MessageSquare, Compass, Sparkles } from 'lucide-react';
import AvatarRenderer from './AvatarRenderer';

interface FriendsSectionProps {
  currentUser: any;
  suggestions: FriendSuggestion[];
  setSuggestions: React.Dispatch<React.SetStateAction<FriendSuggestion[]>>;
  chatGroups: ChatGroup[];
  setChatGroups: React.Dispatch<React.SetStateAction<ChatGroup[]>>;
  onGoToChat: () => void;
}

export default function FriendsSection({
  currentUser,
  suggestions,
  setSuggestions,
  chatGroups,
  setChatGroups,
  onGoToChat,
}: FriendsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showInvitationsOnly, setShowInvitationsOnly] = useState(false);

  // Invite a friend simulation
  const handleInviteFriend = (id: string) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isInvited: true } : s))
    );

    // Simulate auto-acceptance by the other user after 3 seconds for active demonstration!
    setTimeout(() => {
      setSuggestions((prev) =>
        prev.map((s) => {
          if (s.id === id) {
            // Automatically provision a new Chat Group Room if accepted!
            const alreadyExists = chatGroups.some((c) => c.members.includes(s.pseudoName));
            if (!alreadyExists) {
              const newChat: ChatGroup = {
                id: `chat-${Date.now()}`,
                name: s.pseudoName,
                isGroup: false,
                members: [currentUser?.pseudoName || 'Moi', s.pseudoName],
                messages: [
                  {
                    id: `msg-sys-${Date.now()}`,
                    senderId: 'system',
                    senderName: 'Système',
                    content: `🎉 Vous êtes maintenant amis avec @${s.pseudoName} ! Vous pouvez échanger et jouer ensemble.`,
                    timestamp: new Date(),
                  },
                ],
              };
              setChatGroups((prevGroups) => [newChat, ...prevGroups]);
            }
            return { ...s, isAccepted: true };
          }
          return s;
        })
      );
    }, 3000);
  };

  const handleAcceptInvite = (friend: FriendSuggestion) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === friend.id ? { ...s, isAccepted: true, isInvited: false } : s))
    );

    // Provision chat room immediately!
    const alreadyExists = chatGroups.some((c) => c.members.includes(friend.pseudoName));
    if (!alreadyExists) {
      const newChat: ChatGroup = {
        id: `chat-${Date.now()}`,
        name: friend.pseudoName,
        isGroup: false,
        members: [currentUser?.pseudoName || 'Moi', friend.pseudoName],
        messages: [
          {
            id: `msg-sys-${Date.now()}`,
            senderId: 'system',
            senderName: 'Système',
            content: `🎉 Invitation acceptée ! Lancez une discussion avec @${friend.pseudoName}.`,
            timestamp: new Date(),
          },
        ],
      };
      setChatGroups((prev) => [newChat, ...prev]);
    }
  };

  // Filter recommendations based on user bio or gender if matching
  const suggestedPeers = suggestions.filter(
    (s) => !s.isInvited && !s.isAccepted && s.pseudoName !== currentUser?.pseudoName
  );

  // Filter search results
  const searchResults = suggestions.filter(
    (s) =>
      s.pseudoName.toLowerCase().includes(searchQuery.toLowerCase()) &&
      searchQuery !== '' &&
      s.pseudoName !== currentUser?.pseudoName
  );

  const pendingInvites = suggestions.filter((s) => s.isInvited && !s.isAccepted);
  const activeFriends = suggestions.filter((s) => s.isAccepted);

  return (
    <div className="flex flex-col h-full p-4 overflow-hidden select-none">
      {/* SEARCH HEADER ROW */}
      <div className="flex items-center gap-2 mb-4 shrink-0">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Recherche d'amis..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 text-slate-800 font-medium"
          />
        </div>

        {/* HEART BUTTON TO SHOW INVITATIONS */}
        <button
          onClick={() => setShowInvitationsOnly(!showInvitationsOnly)}
          className={`p-2.5 rounded-xl border relative transition-all active:scale-95 ${
            showInvitationsOnly
              ? 'bg-rose-50 border-rose-200 text-rose-500'
              : 'bg-white border-slate-100 text-slate-400 hover:text-rose-500'
          }`}
          title="Invitations d'amis"
        >
          <Heart className="w-4 h-4" fill={showInvitationsOnly ? 'currentColor' : 'none'} />
          {pendingInvites.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[9px] font-bold px-1 rounded-full border border-white">
              {pendingInvites.length}
            </span>
          )}
        </button>
      </div>

      {/* DYNAMIC SCROLL VIEWS */}
      <div className="flex-1 overflow-y-auto space-y-4">
        <AnimatePresence mode="wait">
          {showInvitationsOnly ? (
            /* INVITATIONS PANEL SCREEN */
            <motion.div
              key="invitations"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="space-y-4"
            >
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Invitations en attente ({pendingInvites.length})
                </h3>

                <div className="space-y-2">
                  {pendingInvites.map((invite) => (
                    <div
                      key={invite.id}
                      className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 shadow-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <AvatarRenderer avatarString={invite.avatar} size="sm" mode="head" />
                        <div>
                          <h4 className="font-bold text-xs text-slate-800">@{invite.pseudoName}</h4>
                          <p className="text-[10px] text-slate-400 line-clamp-1">{invite.bio}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleAcceptInvite(invite)}
                        className="bg-rose-500 hover:bg-rose-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl transition-all shadow-xs"
                      >
                        Accepter
                      </button>
                    </div>
                  ))}

                  {pendingInvites.length === 0 && (
                    <div className="text-center py-6 bg-white/40 rounded-2xl border border-dashed border-slate-200">
                      <p className="text-[10px] text-slate-400">Aucune invitation reçue pour le moment.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* ACTIVE FRIENDS LIST */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Mes Amis ({activeFriends.length})
                </h3>
                <div className="space-y-2">
                  {activeFriends.map((friend) => (
                    <div
                      key={friend.id}
                      className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 shadow-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <AvatarRenderer avatarString={friend.avatar} size="sm" mode="head" />
                        <div>
                          <h4 className="font-bold text-xs text-slate-800">@{friend.pseudoName}</h4>
                          <p className="text-[9px] text-green-500 font-semibold">● Connecté</p>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setShowInvitationsOnly(false);
                          onGoToChat();
                        }}
                        className="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 p-2 rounded-xl transition-colors"
                        title="Envoyer un message"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}

                  {activeFriends.length === 0 && (
                    <p className="text-xs text-slate-400 py-3 text-center">Vous n'avez pas encore d'amis connectés.</p>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            /* DEFAULT EXPLORE VIEW */
            <motion.div
              key="explore"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* SEARCH RESULTS (IF QUERY EXISTS) */}
              {searchQuery && (
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Résultats de recherche ({searchResults.length})
                  </h3>
                  <div className="space-y-2">
                    {searchResults.map((res) => (
                      <div
                        key={res.id}
                        className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 shadow-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <AvatarRenderer avatarString={res.avatar} size="sm" mode="head" />
                          <div>
                            <h4 className="font-bold text-xs text-slate-800">@{res.pseudoName}</h4>
                            <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{res.bio}</p>
                          </div>
                        </div>

                        {res.isAccepted ? (
                          <span className="text-[10px] text-indigo-500 font-semibold flex items-center gap-1 bg-indigo-50 px-2 py-1 rounded-xl">
                            <UserCheck className="w-3.5 h-3.5" /> Amis
                          </span>
                        ) : res.isInvited ? (
                          <span className="text-[10px] text-amber-500 font-medium bg-amber-50 px-2 py-1 rounded-xl animate-pulse">
                            Invité...
                          </span>
                        ) : (
                          <button
                            onClick={() => handleInviteFriend(res.id)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl transition-all shadow-xs"
                          >
                            Invitez
                          </button>
                        )}
                      </div>
                    ))}

                    {searchResults.length === 0 && (
                      <p className="text-xs text-slate-400 py-4 text-center">Aucun utilisateur trouvé pour "{searchQuery}".</p>
                    )}
                  </div>
                </div>
              )}

              {/* BIOGRAPHIC SUGGESTIONS */}
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Compass className="w-4 h-4 text-indigo-500" />
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Suggestions d'amis selon votre biographie
                  </h3>
                </div>

                <div className="space-y-2">
                  {suggestedPeers.map((sug) => (
                    <div
                      key={sug.id}
                      className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 shadow-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <AvatarRenderer avatarString={sug.avatar} size="sm" mode="head" />
                        <div>
                          <h4 className="font-bold text-xs text-slate-800">@{sug.pseudoName}</h4>
                          <p className="text-[10px] text-slate-400 line-clamp-1 max-w-[160px]">{sug.bio}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleInviteFriend(sug.id)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl transition-all shadow-xs hover:shadow-indigo-500/10 active:scale-95"
                      >
                        Invitez
                      </button>
                    </div>
                  ))}

                  {suggestedPeers.length === 0 && (
                    <p className="text-xs text-slate-400 py-3 text-center">Aucune nouvelle suggestion disponible.</p>
                  )}
                </div>
              </div>

              {/* DYNAMIC FUN BANNER */}
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-2xl text-white shadow-xs flex items-center gap-3">
                <span className="text-3xl">🚀</span>
                <div>
                  <h4 className="font-bold text-xs">Faites de nouvelles expériences !</h4>
                  <p className="text-[9px] text-indigo-100 mt-0.5 leading-relaxed">
                    Ajoutez des amis pour organiser des sessions de gages ou des parties multi-joueurs en ligne !
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
