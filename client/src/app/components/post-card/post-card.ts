import { Component, input } from '@angular/core';
import { Post } from '../../models/post';
import { PostService } from '../../services/post-service';
import { MatDivider } from "@angular/material/divider";
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-post-card',
  imports: [
    MatDivider,
    MatIcon
  ],
  templateUrl: './post-card.html',
  styleUrl: './post-card.css',
})
export class PostCard{
  
  
  constructor(
    private postService : PostService
  ) {}
  
  post = input.required<Post>();
}
