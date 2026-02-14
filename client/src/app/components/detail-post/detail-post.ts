import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Post } from '../../models/post';
import { CommonModule } from '@angular/common';
import {PostMockService} from '../../mock/postMockService';
import {HttpResponse} from '@angular/common/http';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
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
