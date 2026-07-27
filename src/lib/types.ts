export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  joinedAt: string;
  isActive: boolean;
  lastActiveAt?: string;
}

export interface Report {
  id: string;
  userId: string;
  cityId: string;
  neighborhoodName: string;
  content: string;
  safetyRating: number;
  tags: string[];
  createdAt: string;
  likes: number;
}

export interface CommunityPost {
  id: string;
  user: User;
  content: string;
  cityId?: string;
  cityName?: string;
  tags: string[];
  createdAt: string;
  likes: number;
  comments: number;
}
