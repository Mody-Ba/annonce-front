import { Injectable } from "@angular/core";
import { MockService } from "./mockInterceptor";
import { HttpRequest, HttpResponse } from "@angular/common/http";
import { Post } from "../models/post";

@Injectable({
  providedIn: 'root',
})
export class PostMockService implements MockService{

    private _posts : Post[] = [
        {
            id: 1,
            userId: 1,
            title: 'Title',
            shortDescription: 'short description',
            longDescription: 'long description',
            price: 100,
            availableDate: new Date(2026, 0, 1),
            isActive: true,
            views: 5,
            addressLine: "123 rue abc",
            city: "aaa",
            stateId: "QC",
            countryId: "CA"  
        }
    ];

    handle(req: HttpRequest<any>): HttpResponse<any> {
        let match;

        if(req.url == "api/posts" && req.method === 'GET')
            return this.getPosts();
        if((match = req.url.match(/api\/posts\/(\d+$)/)?.[1]) && req.method === 'GET')
            return this.getPost(Number(match))
        if((match = req.url.match(/api\/posts\/user\/(\d+$)/)?.[1]))
            return this.getUserPost(Number(match));

        return new HttpResponse({
            status: 400,
            responseType: "error",
            body: "Invalid URL"
        });
    }

    private getPosts(): HttpResponse<Post[]>{
        return new HttpResponse({
            status: 200,
            body: this._posts
        })
    }

    private getPost(id: number): HttpResponse<Post>{
        const post = this._posts.find(p => p.id == id);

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
        const posts = this._posts.filter(p => p.userId === userId) ?? [];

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

}