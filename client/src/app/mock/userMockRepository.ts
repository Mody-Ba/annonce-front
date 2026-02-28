import { Injectable } from "@angular/core";
import { User } from "../models/user";

@Injectable({providedIn:'root'})
export class UserMockRepository{
    private _users: User[] = [
        {
            id: 1,
            username: "user",
            password: "1234",
            email: "email",
            firstName: "fname",
            lastName: "lname",
            phoneNumbers: ["911"],
            addressLine: "111 rue abc",
            city: "TR",
            stateId: "QC",
            countryId: "CA"
        }
    ]

    getUsers() : User[]{
        return this._users;
    }

    getUser(id: number): User | undefined{
        return this._users.find(u => u.id == id)
    }

    getUserFromUsernamePassword(username: string, password: string) : User | undefined{
        return this._users.find(u => u.username === username && u.password === password);
    }
}