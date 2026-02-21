import { Injectable } from "@angular/core";
import { MockService } from "./mockInterceptor";
import { HttpRequest, HttpResponse } from "@angular/common/http";
import { Post } from "../models/post";

@Injectable({
  providedIn: 'root',
})
export class PostMockService implements MockService{

  private _posts: Post[] = [
    {
      id: 1,
      userId: 1,
      title: 'Appartement à louer',
      shortDescription: 'Beau 3½ au centre-ville',
      longDescription: 'Grand appartement lumineux proche des services',
      price: 900,
      availableDate: new Date(2026, 0, 1),
      isActive: true,
      views: 5,
      addressLine: "123 Rue Principale",
      city: "Montréal",
      stateId: "QC",
      state: {
        id: "QC",
        name: "Québec",
        countryId: "CA"
      },
      countryId: "CA",
      country: {
        id: "CA",
        name: "Canada"
      },
      user: {
        id: 1,
        username: "mody",
        email: "mody@gmail.com",
        firstName: "Mody",
        lastName: "Ba",
        addressLine: "123 Rue Principale",
        phoneNumbers: ["40340340340"],
        city: "Montréal",
        stateId: "QC",
        state: {
          id: "QC",
          name: "Québec",
          countryId: "CA",
        },
          countryId: "CA",
          country: {
            id: "CA",
            name: "Canada"
          }


        }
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

     getPosts(): HttpResponse<Post[]>{
        return new HttpResponse({
            status: 200,
            body: this._posts
        })
    }

     getPost(id: number): HttpResponse<Post>{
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
  updatePost(updatedPost: Post) {
    const index = this._posts.findIndex(p => p.id === updatedPost.id);
    if (index !== -1) {
      this._posts[index] = updatedPost;
    }
  }


}
