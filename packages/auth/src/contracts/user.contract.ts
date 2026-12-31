export interface User {
  id: string;
  email: string;
  name: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface Session {
  userId: string;
  token: string;
  expiresAt: number;
}
