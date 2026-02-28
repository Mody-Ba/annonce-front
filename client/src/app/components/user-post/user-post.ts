import {Component, OnInit} from '@angular/core';
import { Post } from '../../models/post';
import {ActivatedRoute, RouterLink, RouterModule} from "@angular/router";
import {PostMockService} from '../../mock/postMockService';
import {HttpResponse} from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {CommonModule} from '@angular/common';
import {MatDividerModule} from '@angular/material/divider';
import { PostService } from '../../services/post-service';
import { Observable } from 'rxjs';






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
    private postService:PostService,
    private route: ActivatedRoute
  ) {}

    ngOnInit(): void {
      this.route.paramMap.subscribe(params => {
        let idx = params.get('idx');
        this.posts$ = this.postService.getUserPosts(Number(idx));
      })
    }


}
