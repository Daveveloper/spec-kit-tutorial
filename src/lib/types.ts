export interface Post {
  slug: string;
  title: string;
  date: string;
  summary: string;
  coverImage: string;
  tags: string[];
  content: string;
  readingTime: number;
}

export interface Tag {
  name: string;
  slug: string;
  postCount: number;
}

export interface Author {
  name: string;
  bio: string;
  avatar: string;
}
