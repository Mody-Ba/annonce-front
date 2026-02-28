import { User } from "./user";

export interface Message {
  id?: number;
  postId: number;
  senderId: number;
  sender?: User;
  message: string;
  sentDate: Date;
  read: boolean;
}
