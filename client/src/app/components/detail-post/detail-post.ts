import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Post } from '../../models/post';
import { CommonModule } from '@angular/common';
import { PostService } from '../../services/post-service';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterModule,MatCardModule,
    MatButtonModule,
    MatDividerModule],
  templateUrl: './detail-post.html'
})
export class DetailPost implements OnInit {

  post?: Post;

  constructor(
    private route: ActivatedRoute ,
    private postService: PostService
  ) {}

  ngOnInit(): void {
    const index = Number(this.route.snapshot.paramMap.get('idx'));
    
    this.postService.getPost(index).subscribe({
      next: (data) => {
        this.post = data;
      },
      error: (err) => console.error("Error fetching post details", err)
    });
  }
}
