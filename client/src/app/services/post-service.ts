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

  getActivePosts(){
    return this.httpClient.get<Post[]>("api/posts/active");
  }

  getPost(id: number){
    return this.httpClient.get<Post>(`api/posts/${id}`);
  }

  getPostWithDetails(id: number){
    return this.httpClient.get<Post>(`api/posts/${id}/withDetails`);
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

  viewPost(postId: number){
    return this.httpClient.post(`api/posts/${postId}/view`, null)
  }
}
