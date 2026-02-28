import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Post } from '../../models/post';
import { CommonModule } from '@angular/common';
import { PostService } from '../../services/post-service';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth-service';
import { Message } from '../../models/message';
import { MessageService } from '../../services/message-service';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatDividerModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './detail-post.html'
})
export class DetailPost implements OnInit {
  private authService: AuthService = inject(AuthService);
  readonly isAuthenticated = this.authService.isAuthenticated;
  
  post$: Observable<Post> | undefined;
  contactForm!: FormGroup;

  constructor(
    private route: ActivatedRoute ,
    private postService: PostService,
    private fb: FormBuilder,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });

    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('idx'));
      this.post$ = this.postService.getPost(id);
    });
  }
  sendMessage() {
    if (this.contactForm.valid) {

      const newMessage: Message = {
        senderId: this.authService.user()!.id,
        message: this.contactForm.value.message,
        sentDate: new Date(),
        read: false,
        postId: Number(this.route.snapshot.paramMap.get('idx'))
      };
      
      this.messageService.sendMessage(newMessage).subscribe({
        next: () => {
          this.contactForm.reset();
          alert("Message envoyé !");
        },
        error: () => alert("Erreur lors de l'envoi du message.")
      });
    }
  }
}
