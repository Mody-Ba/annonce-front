import { Injectable } from "@angular/core";
import { MockService } from "./mockInterceptor";
import { HttpRequest, HttpResponse } from "@angular/common/http";
import { Post, PostCreationDTO } from "../models/post";
import { PostMockRepository } from "./postMockRepository";
import { UserMockRepository } from "./userMockRepository";
import { MessageMockRepository } from "./messageMockRepository";

@Injectable({
  providedIn: 'root',
})
export class PostMockService implements MockService{
    constructor(
        private postMockRepository : PostMockRepository,
        private userMockRepository : UserMockRepository,
    ) {}

    handle(req: HttpRequest<any>): HttpResponse<any> {
        let match;

        if (req.url == "api/posts" && req.method === 'GET')
            return this.getPosts();

        if ((match = req.url.match(/api\/posts\/(\d+$)/)?.[1])) {
            if (req.method === 'GET') {
                return this.getPost(Number(match));
            } 
            if (req.method === 'PUT') {
                return this.updatePost(req.body); 
            }
        }
        if (req.url == "api/posts" && req.method === 'POST')
            this.createPost(req.body);

        if ((match = req.url.match(/api\/posts\/user\/(\d+$)/)?.[1]))
            return this.getUserPost(Number(match));

        return new HttpResponse({
            status: 400,
            responseType: "error",
            body: "Invalid URL"
        });
    }

    private createPost(post: PostCreationDTO): HttpResponse<Post> {
        const newPost = this.postMockRepository.createPost(post);

        if(!newPost){
            return new HttpResponse({
                status: 500,
            });
        }
        return new HttpResponse({
            status: 200,
            body: newPost
        });
    }

    private getPosts(): HttpResponse<Post[]>{
        return new HttpResponse({
            status: 200,
            body: this.postMockRepository.getPosts()
        })
    }

    private getPost(id: number): HttpResponse<Post>{
        const post = this.postMockRepository.getPost(id);

        if(post){
            return new HttpResponse({
                status: 200,
                body: post
            });
        }

        return new HttpResponse({
            status: 404
        });
    }

    private getUserPost(userId: number): HttpResponse<Post[]>{
        const user = this.userMockRepository.getUser(userId);
        if(!user){
            return new HttpResponse({
                status: 404
            });
        }

        const posts = this.postMockRepository.getUserPosts(userId);

        if(posts){
            return new HttpResponse({
                status: 200,
                body: posts
            });
        }

        return new HttpResponse({
            status: 404
        });
    }

    private updatePost(updatedPost: Post) {
        const res = this.postMockRepository.updatePost(updatedPost);

        if(!res){
            return new HttpResponse({
                status: 404
            })
        }
        
        return new HttpResponse({
                status: 200,
                body: res
        }); 
    }
}
