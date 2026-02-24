import { Component, OnInit } from '@angular/core';
import { Post } from '../../models/post';
import { PostService } from '../../services/post-service';
import { PostCard } from "../post-card/post-card";
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { MatGridList, MatGridTile } from '@angular/material/grid-list';
import { MatDivider } from "@angular/material/divider";
import { MatIcon } from "@angular/material/icon";
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'app-post-list',
  imports: [
    PostCard,
    AsyncPipe,
    MatGridList,
    MatGridTile,
    MatDivider,
    MatIcon
],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList implements OnInit{

  cols: number = 4;
  posts$: Observable<Post[]> | undefined;
  
  constructor(
    private postService : PostService,
    private breakPointObserver : BreakpointObserver
  ) {}

  ngOnInit(): void {
    this.posts$ = this.postService.getPosts()

    this.breakPointObserver.observe([
      Breakpoints.Small,
      Breakpoints.Medium,
      Breakpoints.Large,
    ]).subscribe(result => {
      if(result.breakpoints[Breakpoints.Small])
        this.cols = 2;
      else if(result.breakpoints[Breakpoints.Medium])
        this.cols = 3;
      else if(result.breakpoints[Breakpoints.Large])
        this.cols = 4
    });
  }
  
}
