import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Message } from '../models/message';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  constructor(
    private httpClient : HttpClient
  ) {}

  getUserMessages(userId: number){
    return this.httpClient.get<Message[]>(`api/messages/user/${userId}`);
  }

  getPostMessages(postId: number){
    return this.httpClient.get<Message[]>(`api/messages/post/${postId}`);
  }

  sendMessage(message: Message){
    console.log(message);
    return this.httpClient.post<Message>(`api/messages`, message);
  }

  markAsReadMessage(msgId: number){
    return this.httpClient.put(`api/messages/${msgId}/read`, null);
  }
}
