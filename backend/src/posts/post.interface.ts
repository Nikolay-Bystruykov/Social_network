export interface Post {
  id: number;
  userId: number;
  username: string;
  description?: string;
  image?: string;
  video?: string;
  likes: number;
  comments: string[];
}