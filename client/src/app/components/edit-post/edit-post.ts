import {Component, OnInit} from '@angular/core';
import {PostMockService} from '../../mock/postMockService';
import {Post} from '../../models/post';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {HttpResponse} from '@angular/common/http';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-edit-post',
  imports: [
    RouterLink,
    FormsModule

  ],
  templateUrl: './edit-post.html',
  styleUrl: './edit-post.css',
})
export class EditPost implements OnInit{

  postEdit!:Post;

  constructor(private route :ActivatedRoute, private postMockService:PostMockService ) {}

  ngOnInit():void {
    this.route.paramMap.subscribe(params=>{
      const id  =Number(params.get('idx'));
      const reponse: HttpResponse<Post> = this.postMockService.getPost(id);
      this.postEdit=reponse.body!
    })


  }


  save() {

  }
}
