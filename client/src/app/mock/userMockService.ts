import { HttpRequest, HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { User } from "../models/user";

@Injectable({
  providedIn: 'root',
})
export class UserMockService{
    private users: User[] = [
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
        if(req.url == "/api/users")
            return this.getUsers();
        if((match = req.url.match(/\/api\/users\/(\d+$)/)) && req.method === 'GET')
            console.log(match);
            //return this.getUser(match.groups[0])

        return new HttpResponse({
            status: 400,
            responseType: "error",
            body: "Invalid URL"
        })
    }

    private getUsers() : HttpResponse<User[]> {
        return new HttpResponse({
            status: 200,
            body: this.users
        });
    }

    private getUser(id: number) : HttpResponse<User>{
        const user = this.users.find(u => u.id == id);
        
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