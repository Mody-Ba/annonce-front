import {Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Post } from '../../models/post';
import { ActivatedRoute, RouterLink, RouterModule } from "@angular/router";
import { PostService } from '../../services/post-service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { Observable } from 'rxjs';
import { MatIcon } from "@angular/material/icon";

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
    MatDividerModule,
    MatIcon
],
  templateUrl: './user-post.html',
  styleUrl: './user-post.css',
})
export class UserPostComponent implements OnInit{
  posts$: Observable<Post[]> | undefined;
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
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('idx'));
      this.posts$ = this.postService.getUserPosts(id);
    });
  }

  addPost(): void {
    // Navigate to the add post page
  }
}
