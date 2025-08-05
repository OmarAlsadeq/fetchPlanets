import NextAuth from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
    };
  }

  interface User {
    id: string;
    role: string;
  }
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  price: string;
  tags: string[];
  boosted: boolean;
  createdAt: string;
};
