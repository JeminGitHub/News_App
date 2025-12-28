import type { User } from './user';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface PostWithAuthor extends Post {
  author?: User;
  imageUrl?: string;
}
