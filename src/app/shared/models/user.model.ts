export interface User {
  _id: string;
  username: string;
  email: string;
  role: 'user' | 'admin' | 'manager';
  createdAt?: string;
}

export interface AuthResponse {
  status: string;
  msg: string;
  data: {
    newuser?: User;
    existuser?: User;
    token: string;
  };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}
