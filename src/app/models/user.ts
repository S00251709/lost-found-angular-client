export interface RegisterUser {
  name: string;
  email: string;
  password: string;
}

export interface PublicUser {
  _id: string;
  name: string;
  email: string;
}

export interface LoginUser {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}