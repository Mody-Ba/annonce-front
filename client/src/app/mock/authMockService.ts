import { HttpRequest, HttpResponse } from "@angular/common/http";
import { MockService } from "./mockInterceptor";
import { UserLogin } from "../models/user-login";
import { UserMockRepository } from "./userMockRepository";
import * as jwt from 'jsonwebtoken';
import { errorContext } from "rxjs/internal/util/errorContext";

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
        const id = this.userMockRepository.getUserId(userLogin.username, userLogin.password);
        if(id){
            const token = jwt.sign({}, 'shhhhh', {
                algorithm: "RS256",
                expiresIn: "1h",
                subject: String(id)
            });

            return new HttpResponse({
                status: 200,
                body: {
                    token: token,
                    expiresId: 3600
                }
            });
        }

        return new HttpResponse({
            status: 401,
            responseType: "error",
            body: "User nnot found"
        });
    }
}