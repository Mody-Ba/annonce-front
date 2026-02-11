import { HttpRequest, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { User } from "../models/user";
import { MockService } from "./mockInterceptor";

@Injectable({
  providedIn: 'root',
})
export class UserMockService implements MockService{
    private _users: User[] = [
        {
            id: 1,
            username: "myName",
            email: "email",
            firstName: "fname",
            lastName: "lname",
            phoneNumber: "911",
            addressLine: "111 rue abc",
            city: "TR",
            stateId: "QC",
            countryId: "CA"
        }
    ]
    
    handle(req: HttpRequest<any>) : HttpResponse<any>{
        let match;
        if(req.url == "api/users" && req.method === 'GET')
            return this.getUsers();
        if((match = req.url.match(/api\/users\/(\d+$)/)?.[1]) && req.method === 'GET')
            return this.getUser(Number(match));

        return new HttpResponse({
            status: 400,
            responseType: "error",
            body: "Invalid URL"
        })
    }

    private getUsers() : HttpResponse<User[]> {
        return new HttpResponse({
            status: 200,
            body: this._users
        });
    }

    private getUser(id: number) : HttpResponse<User>{
        const user = this._users.find(u => u.id == id);
        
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
}