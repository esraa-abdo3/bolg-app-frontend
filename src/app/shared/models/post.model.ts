export interface PostAuthor {
  _id: string;
  username: string;
  email: string;
}

export interface Post {
  _id: string;
  title: string;
  content: string;
  author: string | PostAuthor;
  group?: string | null;
  images?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PostsResponse {
  status: string;
  msg: string;
  data: Post[];
}

export interface SinglePostResponse {
  status: string;
  msg: string;
  data: Post;
}
