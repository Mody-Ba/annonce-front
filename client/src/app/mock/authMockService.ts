import { HttpRequest, HttpResponse } from "@angular/common/http";
import { MockService } from "./mockInterceptor";
import { UserLogin } from "../models/user-login";
import { UserMockRepository } from "./userMockRepository";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class AuthMockService implements MockService{
    constructor(
        private userMockRepository : UserMockRepository
    ) {}

    handle(req: HttpRequest<any>): HttpResponse<any> {
        if(req.url === 'api/auth/login' && req.method === 'POST')
            return this.login(req.body);
       
        return new HttpResponse({
            status: 400,
            responseType: "error",
            body: "Invalid URL"
        });
    }
 
    private login(userLogin: UserLogin) : HttpResponse<any>{
        const user = this.userMockRepository.getUserFromUsernamePassword(userLogin.username, userLogin.password);
        if(user){
            return new HttpResponse({
                status: 200,
                body: {
                    user: user,
                }
            });
        }

        return new HttpResponse({
            status: 401,
            responseType: "error",
            body: "Invalid Auth"
        });
    }
}