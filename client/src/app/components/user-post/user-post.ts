import {Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Post } from '../../models/post';
import { RouterLink, RouterModule } from "@angular/router";
import { PostService } from '../../services/post-service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-user-post',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule

  ],
  templateUrl: './user-post.html',
  styleUrl: './user-post.css',
})
export class UserPostComponent implements OnInit{
  posts: Post[] = [];
  displayedColumns: string[] = [
    'id',
    'userId',
    'title',
    'shortDescription',
    'longDescription',
    'price',
    'availableDate',
    'isActive',
    'views',
    'addressLine',
    'city',
    'state',
    'country',
    'user',
    'actions'
  ];

  constructor(
    private postService: PostService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const currentUserId = 1;
    
    this.postService.getUserPosts(currentUserId).subscribe({
      next: (data) => {
        this.posts = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error("Error fetching user posts", err)
    });
  }
}
