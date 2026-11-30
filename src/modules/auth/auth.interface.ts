export type Role = "attendee" | "organizer";

export interface AuthUser {
  id: number;
  role: Role;
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
  role: Role;
  created_at: Date;
  updated_at: Date;
}

export interface UserWithPassword extends IUser {
  password: string;
}
