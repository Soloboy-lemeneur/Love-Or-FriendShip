/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect } from 'react';
import { ChatGroup, Message } from '../types';
import { MessageSquare, ArrowLeft, Send, Pin, Trash2, Copy, Share, Users, Clock, Flame, Info, Check, CornerUpRight } from 'lucide-react';

interface ChatSectionProps {
  currentUser: any;
  chatGroups: ChatGroup[];
  setChatGroups: React.Dispatch<React.SetStateAction<ChatGroup[]>>;
}

export default function ChatSection({ currentUser, chatGroups, setChatGroups }: ChatSectionProps) {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [typedMessage, setTypedMessage] = useState('');

  // Group creation state
  const [isCreatingGroup, setIsCreatingGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  // Selected message for long-press / right-click menu
  const [activeMessageAction, setActiveMessageAction] = useState<Message | null>(null);
  const [copiedNotification, setCopiedNotification] = useState(false);

  // Chat parameters
  const [ephemeralSetting, setEphemeralSetting] = useState<'off' | '24h' | '7d' | '1m' | '90d'>('off');
  const [showConfigMenu, setShowConfigMenu] = useState(false);

  const activeChat = chatGroups.find((c) => c.id === selectedChatId);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (activeChat) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeChat?.messages?.length, selectedChatId]);

  // Handle send message
  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!typedMessage.trim() || !selectedChatId) return;

    let expiryDate: Date | undefined;
    if (ephemeralSetting !== 'off') {
      const now = new Date();
      if (ephemeralSetting === '24h') now.setHours(now.getHours() + 24);
      else if (ephemeralSetting === '7d') now.setDate(now.getDate() + 7);
      else if (ephemeralSetting === '1m') now.setMonth(now.getMonth() + 1);
      else if (ephemeralSetting === '90d') now.setDate(now.getDate() + 90);
      expiryDate = now;
    }

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: 'me',
      senderName: currentUser?.pseudoName || 'Moi',
      content: typedMessage,
      timestamp: new Date(),
      isEphemeral: ephemeralSetting !== 'off',
      ephemeralDuration: ephemeralSetting === 'off' ? undefined : ephemeralSetting,
      ephemeralExpiry: expiryDate,
    };

    setChatGroups((prev) =>
      prev.map((group) => {
        if (group.id === selectedChatId) {
          return {
            ...group,
            messages: [...group.messages, newMsg],
          };
        }
        return group;
      })
    );

    setTypedMessage('');

    // Simulated reply from the other participant after 1.5 seconds!
    const activeGroup = chatGroups.find((c) => c.id === selectedChatId);
    if (activeGroup && !activeGroup.isGroup) {
      const otherUser = activeGroup.members.find((m) => m !== currentUser?.pseudoName) || 'Ami';
      setTimeout(() => {
        const replyMsg: Message = {
          id: `msg-reply-${Date.now()}`,
          senderId: otherUser,
          senderName: otherUser,
          content: `Génial ! Je suis bien d'accord. On se fait une partie de jeu bientôt ? 🎮`,
          timestamp: new Date(),
        };

        setChatGroups((prev) =>
          prev.map((g) => {
            if (g.id === selectedChatId) {
              return { ...g, messages: [...g.messages, replyMsg] };
            }
            return g;
          })
        );
      }, 1500);
    }
  };

  // Chat message options handling
  const handlePinMessage = (msg: Message, duration: '24h' | '7d' | '1m') => {
    const expiry = new Date();
    if (duration === '24h') expiry.setHours(expiry.getHours() + 24);
    else if (duration === '7d') expiry.setDate(expiry.getDate() + 7);
    else if (duration === '1m') expiry.setMonth(expiry.getMonth() + 1);

    setChatGroups((prev) =>
      prev.map((g) => {
        if (g.id === selectedChatId) {
          const updatedMsgs = g.messages.map((m) =>
            m.id === msg.id ? { ...m, isPinned: true, pinDuration: duration, pinExpiry: expiry } : m
          );
          return {
            ...g,
            messages: updatedMsgs,
            pinnedMessageId: msg.id,
          };
        }
        return g;
      })
    );
    setActiveMessageAction(null);
  };

  const handleDeleteMessageForMe = (msgId: string) => {
    setChatGroups((prev) =>
      prev.map((g) => {
        if (g.id === selectedChatId) {
          return {
            ...g,
            messages: g.messages.filter((m) => m.id !== msgId),
            pinnedMessageId: g.pinnedMessageId === msgId ? undefined : g.pinnedMessageId,
          };
        }
        return g;
      })
    );
    setActiveMessageAction(null);
  };

  const handleDeleteMessageForAll = (msgId: string) => {
    // Only allow for messages sent by 'me'
    setChatGroups((prev) =>
      prev.map((g) => {
        if (g.id === selectedChatId) {
          const updatedMsgs = g.messages.map((m) =>
            m.id === msgId
              ? { ...m, content: '🚫 Ce message a été supprimé pour tous.', senderId: 'system' }
              : m
          );
          return {
            ...g,
            messages: updatedMsgs,
            pinnedMessageId: g.pinnedMessageId === msgId ? undefined : g.pinnedMessageId,
          };
        }
        return g;
      })
    );
    setActiveMessageAction(null);
  };

  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedNotification(true);
    setTimeout(() => {
      setCopiedNotification(false);
      setActiveMessageAction(null);
    }, 1500);
  };

  const handleForwardMessage = (msg: Message, targetGroupId: string) => {
    const forwardedMsg: Message = {
      id: `msg-fwd-${Date.now()}`,
      senderId: 'me',
      senderName: currentUser?.pseudoName || 'Moi',
      content: `[Transféré] ${msg.content}`,
      timestamp: new Date(),
    };

    setChatGroups((prev) =>
      prev.map((g) => {
        if (g.id === targetGroupId) {
          return {
            ...g,
            messages: [...g.messages, forwardedMsg],
          };
        }
        return g;
      })
    );

    alert(`Message transféré avec succès !`);
    setActiveMessageAction(null);
  };

  // Handle group chat creation
  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName.trim() || selectedMembers.length === 0) return;

    const newGroup: ChatGroup = {
      id: `group-${Date.now()}`,
      name: newGroupName,
      isGroup: true,
      members: [currentUser?.pseudoName || 'Moi', ...selectedMembers],
      messages: [
        {
          id: `msg-system-${Date.now()}`,
          senderId: 'system',
          senderName: 'Système',
          content: `🏆 Groupe "${newGroupName}" créé par @${currentUser?.pseudoName}. Amusez-vous bien !`,
          timestamp: new Date(),
        },
      ],
    };

    setChatGroups([newGroup, ...chatGroups]);
    setNewGroupName('');
    setSelectedMembers([]);
    setIsCreatingGroup(false);
    setSelectedChatId(newGroup.id);
  };

  const toggleSelectMember = (pseudo: string) => {
    if (selectedMembers.includes(pseudo)) {
      setSelectedMembers(selectedMembers.filter((m) => m !== pseudo));
    } else {
      setSelectedMembers([...selectedMembers, pseudo]);
    }
  };

  // Get active other users to talk to / add to group
  const possibleFriends = ['K. komlan', 'J=P-D', 'Ok.koff', 'Amélie', 'Karim', 'Yuki'];

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {/* VIEW A: CHATS LIST */}
        {!selectedChatId && (
          <motion.div
            key="list"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="flex flex-col h-full p-4"
          >
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-600" />
                Discussions
              </h2>

              <button
                onClick={() => setIsCreatingGroup(true)}
                className="text-xs bg-indigo-50 text-indigo-600 font-bold px-3 py-1.5 rounded-xl hover:bg-indigo-100 transition-colors flex items-center gap-1"
              >
                <Users className="w-3.5 h-3.5" />
                Créer Groupe
              </button>
            </div>

            {/* LIST OF CONTACTS / CONVERSATIONS */}
            <div className="flex-1 overflow-y-auto space-y-2">
              {chatGroups.map((chat) => {
                const isSystem = chat.messages[chat.messages.length - 1]?.senderId === 'system';
                const lastMsg = chat.messages[chat.messages.length - 1];
                const displayName = chat.isGroup
                  ? chat.name
                  : chat.members.find((m) => m !== currentUser?.pseudoName) || 'Ami';

                return (
                  <motion.button
                    key={chat.id}
                    onClick={() => setSelectedChatId(chat.id)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-white p-3 rounded-2xl shadow-xs border border-slate-100 flex items-center justify-between gap-3 text-left hover:border-indigo-100 transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-lg font-bold font-mono">
                        {chat.isGroup ? '👥' : displayName[0]?.toUpperCase() || '👤'}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-slate-800">{displayName}</h4>
                        <p className="text-[10px] text-slate-400 truncate mt-0.5">
                          {lastMsg ? (
                            <>
                              <span className="font-semibold">
                                {lastMsg.senderId === 'me' ? 'Moi' : `@${lastMsg.senderName}`} :{' '}
                              </span>
                              {lastMsg.content}
                            </>
                          ) : (
                            'Aucun message'
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[8px] text-slate-400">
                        {lastMsg ? new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* DIALOG FOR CREATING GROUP CHAT */}
            <AnimatePresence>
              {isCreatingGroup && (
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs z-20 flex items-center justify-center p-4">
                  <motion.form
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onSubmit={handleCreateGroup}
                    className="bg-white rounded-3xl p-5 w-full max-w-sm border border-slate-100 shadow-xl space-y-4"
                  >
                    <div className="text-center">
                      <h3 className="font-bold text-sm text-slate-800">Nouveau Groupe de Discussion</h3>
                      <p className="text-[10px] text-slate-400 mt-1">Créez une équipe pour échanger pendant vos jeux</p>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 block mb-1">Nom du groupe</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Team Aventuriers 🏆"
                        value={newGroupName}
                        onChange={(e) => setNewGroupName(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 block mb-1.5">Membres à inviter</label>
                      <div className="grid grid-cols-2 gap-2 max-h-24 overflow-y-auto bg-slate-50 p-2 rounded-xl border border-slate-100">
                        {possibleFriends.map((friend) => {
                          const isSelected = selectedMembers.includes(friend);
                          return (
                            <button
                              key={friend}
                              type="button"
                              onClick={() => toggleSelectMember(friend)}
                              className={`p-1.5 rounded-lg text-left text-[10px] font-medium transition-colors ${
                                isSelected ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-50'
                              }`}
                            >
                              {isSelected ? '✓ ' : '+ '} @{friend}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setIsCreatingGroup(false)}
                        className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold"
                      >
                        Créer Groupe
                      </button>
                    </div>
                  </motion.form>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* VIEW B: ACTIVE CONVERSATION SCREEN */}
        {selectedChatId && activeChat && (
          <motion.div
            key="chat-room"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="flex flex-col h-full bg-white relative"
          >
            {/* CHAT HEADER */}
            <header className="px-3 py-2 bg-white border-b border-slate-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedChatId(null);
                    setShowConfigMenu(false);
                  }}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>

                <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">
                  {activeChat.isGroup ? '👥' : (activeChat.members.find((m) => m !== currentUser?.pseudoName) || 'A')[0]?.toUpperCase()}
                </div>

                <div>
                  <h4 className="font-bold text-xs text-slate-800">
                    {activeChat.isGroup ? activeChat.name : `@${activeChat.members.find((m) => m !== currentUser?.pseudoName)}`}
                  </h4>
                  <p className="text-[9px] text-green-500 font-semibold">● En ligne</p>
                </div>
              </div>

              {/* Chat settings toggle (pin / ephemeral options) */}
              <button
                onClick={() => setShowConfigMenu(!showConfigMenu)}
                className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <Clock className="w-4 h-4" />
              </button>
            </header>

            {/* CHAT CONFIG DRAWER (EPHEMERAL & PIN CONFIGURATION) */}
            <AnimatePresence>
              {showConfigMenu && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  className="bg-indigo-50/90 backdrop-blur-xs border-b border-indigo-100 px-4 py-3 text-xs space-y-2 shrink-0 overflow-hidden relative"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-indigo-950 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
                      Messages Éphémères (Auto-suppression)
                    </span>
                    <button
                      onClick={() => setShowConfigMenu(false)}
                      className="text-[10px] text-indigo-600 font-semibold"
                    >
                      OK
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-1 pt-1">
                    {[
                      { id: 'off', label: 'Off' },
                      { id: '24h', label: '24h' },
                      { id: '7d', label: '7 Jours' },
                      { id: '1m', label: '1 Mois' },
                      { id: '90d', label: '90 Jours' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setEphemeralSetting(opt.id as any)}
                        className={`py-1 rounded text-[9px] font-bold text-center border transition-all ${
                          ephemeralSetting === opt.id
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* PINNED MESSAGES TOP BANNER */}
            {activeChat.pinnedMessageId && (
              <div className="bg-amber-50 border-b border-amber-100 px-3 py-1.5 flex items-center justify-between text-[10px] text-amber-800 shrink-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Pin className="w-3 h-3 text-amber-500 rotate-45 shrink-0" />
                  <span className="font-semibold shrink-0">Épinglé : </span>
                  <span className="truncate">
                    {activeChat.messages.find((m) => m.id === activeChat.pinnedMessageId)?.content}
                  </span>
                </div>
                <button
                  onClick={() =>
                    setChatGroups((prev) =>
                      prev.map((g) => (g.id === activeChat.id ? { ...g, pinnedMessageId: undefined } : g))
                    )
                  }
                  className="text-amber-600 font-bold ml-2 hover:underline shrink-0"
                >
                  Détacher
                </button>
              </div>
            )}

            {/* CHAT MESSAGES CONTAINER */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
              {activeChat.messages.map((msg) => {
                const isSystem = msg.senderId === 'system';
                const isMe = msg.senderId === 'me';

                if (isSystem) {
                  return (
                    <div key={msg.id} className="text-center">
                      <span className="bg-indigo-50/80 text-indigo-700 border border-indigo-100/50 text-[9px] px-2.5 py-1 rounded-full font-medium inline-block max-w-[90%]">
                        {msg.content}
                      </span>
                    </div>
                  );
                }

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-[8px] font-bold text-slate-400">
                        {isMe ? 'Moi' : `@${msg.senderName}`}
                      </span>
                      {msg.isPinned && (
                        <Pin className="w-2.5 h-2.5 text-amber-500 rotate-45" />
                      )}
                      {msg.isEphemeral && (
                        <Flame className="w-2.5 h-2.5 text-orange-500" />
                      )}
                    </div>

                    {/* Chat Bubble with Interactive Dialog Right-Click / Long-Press */}
                    <button
                      type="button"
                      onContextMenu={(e) => {
                        e.preventDefault();
                        setActiveMessageAction(msg);
                      }}
                      onClick={() => setActiveMessageAction(msg)}
                      className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-xs text-left transition-all relative ${
                        isMe
                          ? 'bg-indigo-600 text-white rounded-tr-none shadow-xs shadow-indigo-500/10'
                          : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                      }`}
                    >
                      <p>{msg.content}</p>
                    </button>
                    <span className="text-[8px] text-slate-400 mt-1">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}

              {activeChat.messages.length === 0 && (
                <div className="text-center py-12 text-slate-400 text-xs">
                  Aucun message. Dites salut ! 👋
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* INPUT MESSAGE FORM */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2 shrink-0">
              <input
                type="text"
                placeholder="Saisissez votre message..."
                value={typedMessage}
                onChange={(e) => setTypedMessage(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/10 text-slate-800"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-xl transition-all active:scale-95 flex items-center justify-center shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* MESSAGE ACTION DIALOG OVERLAY (4 OPTIONS) */}
            <AnimatePresence>
              {activeMessageAction && (
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs z-30 flex items-center justify-center p-4">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-white rounded-3xl p-5 w-full max-w-xs border border-slate-100 shadow-xl space-y-3.5"
                  >
                    <div className="text-center pb-2 border-b border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400">Options du message</span>
                      <p className="text-xs font-semibold text-slate-700 truncate mt-1">
                        "{activeMessageAction.content}"
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      {/* 1. Copy message text */}
                      <button
                        onClick={() => handleCopyMessage(activeMessageAction.content)}
                        className="w-full text-left py-2 px-3 rounded-xl hover:bg-slate-50 flex items-center gap-2 text-xs font-semibold text-slate-600 transition-colors"
                      >
                        <Copy className="w-4 h-4 text-slate-400" />
                        Copier le message
                      </button>

                      {/* 2. Pin message options */}
                      <div className="py-1 px-3 space-y-1 bg-amber-50/50 border border-amber-100/50 rounded-xl">
                        <span className="text-[9px] font-bold text-amber-800 flex items-center gap-1">
                          <Pin className="w-3 h-3 rotate-45" /> Épingler pour...
                        </span>
                        <div className="grid grid-cols-3 gap-1 mt-1">
                          {(['24h', '7d', '1m'] as const).map((dur) => (
                            <button
                              key={dur}
                              onClick={() => handlePinMessage(activeMessageAction, dur)}
                              className="bg-white hover:bg-amber-100 border border-amber-200 py-1 rounded text-[9px] font-bold text-amber-700"
                            >
                              {dur === '24h' ? '24h' : dur === '7d' ? '7 J' : '1 Mois'}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 3. Forward Message */}
                      <div className="py-1.5 px-3 space-y-1.5 bg-indigo-50/40 border border-indigo-100/50 rounded-xl">
                        <span className="text-[9px] font-bold text-indigo-800 flex items-center gap-1">
                          <CornerUpRight className="w-3 h-3" /> Transférer à...
                        </span>
                        <div className="max-h-20 overflow-y-auto space-y-1">
                          {chatGroups
                            .filter((g) => g.id !== selectedChatId)
                            .map((g) => (
                              <button
                                key={g.id}
                                onClick={() => handleForwardMessage(activeMessageAction, g.id)}
                                className="w-full text-left bg-white border border-slate-100 p-1 rounded hover:bg-indigo-50 text-[9px] font-bold text-slate-700 truncate"
                              >
                                {g.isGroup ? `👥 ${g.name}` : `@${g.members.find((m) => m !== currentUser?.pseudoName)}`}
                              </button>
                            ))}
                        </div>
                      </div>

                      {/* 4. Delete messages options */}
                      <button
                        onClick={() => handleDeleteMessageForMe(activeMessageAction.id)}
                        className="w-full text-left py-2 px-3 rounded-xl hover:bg-slate-50 flex items-center gap-2 text-xs font-semibold text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                        Supprimer pour moi
                      </button>

                      {activeMessageAction.senderId === 'me' && (
                        <button
                          onClick={() => handleDeleteMessageForAll(activeMessageAction.id)}
                          className="w-full text-left py-2 px-3 rounded-xl hover:bg-red-50 flex items-center gap-2 text-xs font-bold text-red-700 transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                          Supprimer pour tous
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => setActiveMessageAction(null)}
                      className="w-full py-1.5 text-xs font-semibold text-slate-500 bg-slate-100 rounded-xl text-center hover:bg-slate-200 transition-colors"
                    >
                      Fermer
                    </button>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {copiedNotification && (
              <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-3 py-1.5 rounded-full z-40 shadow">
                Message copié dans le presse-papier !
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
