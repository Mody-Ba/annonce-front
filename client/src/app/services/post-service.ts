import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Post, PostCreationDTO } from '../models/post';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  constructor(
    private httpClient : HttpClient
  ) {}

  getPosts(){
    return this.httpClient.get<Post[]>("api/posts");
  }

  getPost(id: number){
    return this.httpClient.get<Post>(`api/posts/${id}`);
  }

  getUserPosts(userId: number){
    return this.httpClient.get<Post[]>(`api/posts/user/${userId}`);
  }

  updatePost(post: Post): Observable<Post> {
    return this.httpClient.put<Post>(`api/posts/${post.id}`, post);
  }

  createPost(post: PostCreationDTO): Observable<Post> {
    return this.httpClient.post<Post>(`api/posts`, post);
  }
}
