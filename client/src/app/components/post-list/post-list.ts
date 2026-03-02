import { Component, OnInit } from '@angular/core';
import { Post } from '../../models/post';
import { PostService } from '../../services/post-service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { MatDivider } from "@angular/material/divider";
import { MatIcon } from "@angular/material/icon";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-post-list',
  imports: [
    AsyncPipe,
    MatDivider,
    MatIcon,
    RouterLink
],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList implements OnInit{

  cols: number = 4;
  posts$: Observable<Post[]> | undefined;
  
  constructor(
    private postService : PostService
  ) {}

  ngOnInit(): void {
    this.posts$ = this.postService.getActivePosts()
  }
}
