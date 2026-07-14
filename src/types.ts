export interface User {
  id: string;
  name: string;
  institution: string;
  avatarUrl?: string;
  isVerified: boolean;
  helpTag?: string;
  learningTag?: string;
  helpStreakCount: number;
  lastHelpedAt?: string;
  followingCount: number;
}

export interface Post {
  id: string;
  author: User;
  title: string;
  content: string;
  timestamp: string;
  created_at?: string;
  hub: string;
  category: string;
  subjectTag: string;
  moodTag?: 'vent' | 'gossip' | 'question' | 'win' | 'general';
  mediaUrls?: string[];
  repostOfId?: string;
  reactionCounts: {
    like: number;
    laugh: number;
    support: number;
    fire: number;
  };
  upvotes: number;
  responses: number;
  markedHelpful: boolean;
  helpfulCommentId?: string;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  parent_id?: string;
  author: User;
}
