export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  dateRegistered?: string;
  skills: string[];
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export type CreateUserDTO = {
  firstName: string;
  lastName: string;
  email: string;
  skills: string[];
  dateRegistered?: string;
};

export type UpdateUserDTO = CreateUserDTO;
