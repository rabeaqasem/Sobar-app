export type TabType = 'home' | 'discover' | 'create' | 'messages' | 'profile';

export type ScreenType =
  | 'splash'
  | 'auth'
  | 'home'
  | 'discover'
  | 'create'
  | 'messages'
  | 'chat'
  | 'profile'
  | 'notifications'
  | 'settings';

export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  isVerified?: boolean;
  isOnline?: boolean;
  lastSeen?: string;
  bio?: string;
  followers?: number;
  following?: number;
  posts?: number;
  coverImage?: string;
}

export interface Story {
  id: string;
  user: User;
  image: string;
  viewed: boolean;
  timestamp: string;
}

export interface Post {
  id: string;
  user: User;
  content: string;
  images?: string[];
  video?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  liked: boolean;
  saved: boolean;
  isVideo?: boolean;
  music?: string;
}

export interface Chat {
  id: string;
  user: User;
  lastMessage: string;
  timestamp: string;
  unread: number;
  pinned?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  read: boolean;
  type: 'text' | 'image' | 'voice';
}

export interface Notification {
  id: string;
  user: User;
  type: 'like' | 'comment' | 'follow' | 'mention';
  content: string;
  timestamp: string;
  read: boolean;
  postImage?: string;
}

export interface TrendingTopic {
  id: string;
  title: string;
  category: string;
  posts: number;
  image: string;
}
