import { Injectable, signal } from '@angular/core';
import { Message } from '../models/message.model';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private messages = signal<Message[]>([
    {
      id: 1,
      senderName: 'Jean Dupont',
      senderEmail: 'jean@email.com',
      content: 'Bonjour, appartement disponible ?',
      date: '01/01/2026',
      read: false
    },
    {
      id: 2,
      senderName: 'Marie Tremblay',
      senderEmail: 'marie@email.com',
      content: 'Peut-on visiter ?',
      date: '02/01/2026',
      read: true
    }
  ]);

  getMessages() {
    return this.messages.asReadonly();
  }

  markAsRead(id: number) {
    this.messages.update(msgs =>
      msgs.map(m =>
        m.id === id ? { ...m, read: true } : m)
    );
  }
  addMessage(message: Message) {
    const current = this.messages();
    this.messages.set([...current, message]);
  }
}
