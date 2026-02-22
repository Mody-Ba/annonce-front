import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Post } from '../../models/post';
import { CommonModule } from '@angular/common';
import {PostMockService} from '../../mock/postMockService';
import {HttpResponse} from '@angular/common/http';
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

  post!: Post;

  constructor(private route: ActivatedRoute ,
  private postMockService:PostMockService ) {}

  ngOnInit(): void {

    const index = Number(this.route.snapshot.paramMap.get('idx'));
    const reponse = this.postMockService.getPost(index)
    this.post=reponse.body!;


  }

}
