import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
import { MessageService } from '../../services/message.service';
import { Message } from '../../models/message.model';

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
  post?: Post;
  contactForm!: FormGroup;

  constructor(
    private route: ActivatedRoute ,
    private postService: PostService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
  private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });

    const index = Number(this.route.snapshot.paramMap.get('idx'));

    this.postService.getPost(index).subscribe({
      next: (data) => {
        this.post = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error("Error fetching post details", err)
    });
  }
  sendMessage() {
    if (this.contactForm.valid) {

      const newMessage: Message = {
        id: Date.now(),
        senderName: 'Moi',
        senderEmail: 'moi@email.com',
        content: this.contactForm.value.message,
        date: new Date().toLocaleDateString(),
        read: false
      };

      this.messageService.addMessage(newMessage);

      this.contactForm.reset();
      alert("Message envoyé !");
    }
  }
}
