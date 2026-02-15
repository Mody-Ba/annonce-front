import {Component, OnInit} from '@angular/core';
import { Post } from '../../models/post';
import {RouterLink, RouterModule} from "@angular/router";
import {PostMockService} from '../../mock/postMockService';
import {HttpResponse} from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {CommonModule} from '@angular/common';
import {MatDividerModule} from '@angular/material/divider';






@Component({
  selector: 'app-post',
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
  templateUrl: './post.html',
  styleUrl: './post.css',
})
export class PostComponent implements OnInit{

  posts!: Post[];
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
    private postMockService:PostMockService) {}

    ngOnInit(): void {
      const response = this.postMockService.getPosts();
      this.posts = response.body!



    }


}
