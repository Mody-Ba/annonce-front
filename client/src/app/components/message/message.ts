import { Component, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from '../../services/message.service';
import { Message } from '../../models/message.model';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-message',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './message.html',
  styleUrl: './message.css'
})
export class MessageComponent {

  messages: Signal<Message[]>;

  constructor(private messageService: MessageService) {
    this.messages = this.messageService.getMessages();
  }

  markAsRead(id: number): void {
    this.messageService.markAsRead(id);
  }
  newMessage: string = '';

  sendMessage() {
    if (!this.newMessage.trim()) return;

    const message = {
      id: Date.now(),
      senderName: 'Moi',
      senderEmail: 'moi@email.com',
      content: this.newMessage,
      date: new Date().toLocaleDateString(),
      read: true
    };

    this.messageService.addMessage(message);
    this.newMessage = '';
  }
}
