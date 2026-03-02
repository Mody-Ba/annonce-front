import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Message } from '../../models/message';
import {FormsModule} from '@angular/forms';
import { MessageService } from '../../services/message-service';
import { AuthService } from '../../services/auth-service';
import { Observable } from 'rxjs';
import { MatDivider } from "@angular/material/divider";

@Component({
  selector: 'app-message',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDivider],
  templateUrl: './message.html',
  styleUrl: './message.css'
})
export class MessageComponent {
  private authService: AuthService = inject(AuthService);
  messages$: Observable<Message[]> | undefined;

  constructor(private messageService: MessageService) {
    this.messages$ = this.messageService.getUserMessages(this.authService.user()!.id);
  }

  markAsRead(msg: Message): void {
    this.messageService.markAsReadMessage(msg.id!).subscribe({
      next: () => msg.read = true
    });
  }
}
