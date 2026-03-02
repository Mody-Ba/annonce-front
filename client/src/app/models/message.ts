import { User } from "./user";

export interface Message {
  id?: number;
  postId: number;
  senderId: number;
  sender?: User;
  subject: string;
  message: string;
  sentDate: Date;
  read: boolean;
}
