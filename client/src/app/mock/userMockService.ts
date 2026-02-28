import { HttpRequest, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { User } from "../models/user";
import { MockService } from "./mockInterceptor";
import { UserMockRepository } from "./userMockRepository";

@Injectable({
  providedIn: 'root',
})
export class UserMockService implements MockService{   
    constructor(
        private userMockRepository: UserMockRepository
    ) {}

    handle(req: HttpRequest<any>) : HttpResponse<any>{
        let match;
        
        if(req.url == "api/users" && req.method === 'GET')
            return this.getUsers();

        if(req.url == "api/users" && req.method === 'POST')
            return this.createUser(req.body);
            
        if((match = req.url.match(/api\/users\/(\d+$)/)?.[1])) {
            if (req.method === 'GET') {
                return this.getUser(Number(match));
            }
            if (req.method === 'PUT') {
                return this.updateUser(req.body);
            }
        }

        return new HttpResponse({
            status: 400,
            responseType: "error",
            body: "Invalid URL"
        });
    }

    private getUsers() : HttpResponse<User[]> {
        return new HttpResponse({
            status: 200,
            body: this.userMockRepository.getUsers()
        });
    }

    private getUser(id: number) : HttpResponse<User>{
        const user = this.userMockRepository.getUser(id);
        
        if(user){
            return new HttpResponse({
                status: 200,
                body: user
            });
        }

        return new HttpResponse({
            status: 404
        });
    }

    private createUser(user: User): HttpResponse<User> {
        const newUser = this.userMockRepository.createUser(user);
        return new HttpResponse({ status: 201, body: newUser });
    }

    private updateUser(user: User): HttpResponse<User> {
        const res = this.userMockRepository.updateUser(user);
        if(!res) {
            return new HttpResponse({ status: 404 });
        }
        return new HttpResponse({ status: 200, body: res });
    }
}
