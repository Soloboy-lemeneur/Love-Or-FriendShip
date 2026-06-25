/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  pseudoName: string;
  email: string;
  bio?: string;
  gender: 'Homme' | 'Femme' | 'Autre' | '';
  birthDate: string;
  birthPlace: string;
  avatar: string; // SVG or local preset name
  completedDaresCount?: number;
}

export interface Game {
  id: string;
  title: string;
  category: string;
  logo: string; // Description or emoji
  description: string;
  isPlayable: boolean;
  hearts: number;
}

export interface Message {
  id: string;
  senderId: string; // 'me' or other pseudoName
  senderName: string;
  content: string;
  timestamp: Date;
  isPinned?: boolean;
  pinDuration?: '24h' | '7d' | '1m';
  pinExpiry?: Date;
  isEphemeral?: boolean;
  ephemeralDuration?: '24h' | '7d' | '1m' | '90d';
  ephemeralExpiry?: Date;
}

export interface ChatGroup {
  id: string;
  name: string;
  isGroup: boolean;
  members: string[]; // List of pseudoNames
  messages: Message[];
  pinnedMessageId?: string;
}

export interface FeedbackReview {
  id: string;
  userPseudo: string;
  email: string;
  content: string;
  timestamp: Date;
  rating: number;
  adminReply?: string;
  replyTimestamp?: Date;
}

export interface FriendSuggestion {
  id: string;
  pseudoName: string;
  avatar: string;
  bio: string;
  gender: string;
  isInvited: boolean;
  isAccepted: boolean;
}

export type ThemeType = 'sombre' | 'clair' | 'amour' | 'joyeux' | 'kinetic';
