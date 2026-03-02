import { Injectable } from "@angular/core";
import { User } from "../models/user";

@Injectable({providedIn:'root'})
export class UserMockRepository{
    private _users: User[] = [
        {
            id: 1,
            username: "user",
            password: "1234",
            email: "email@test.com",
            firstName: "fname",
            lastName: "lname",
            phoneNumbers: ["911"],
            addressLine: "111 rue abc",
            city: "TR",
            stateId: "QC",
            countryId: "CA"
        }
    ]

    constructor() {
        const savedUsers = localStorage.getItem('mock_users');
        if (savedUsers) {
            this._users = JSON.parse(savedUsers);
        }
    }

    getUsers() : User[]{
        return this._users;
    }

    getUser(id: number): User | undefined{
        return this._users.find(u => u.id == id)
    }

    getUserFromUsernamePassword(username: string, password: string) : User | undefined{
        console.log(this._users);
        return this._users.find(u => u.username === username && u.password === password);
    }
    
    createUser(user: User): User {
        const nextId = this._users.length > 0 ? Math.max(...this._users.map(u => u.id)) + 1 : 1;
        user.id = nextId;
        
        this._users.push(user);
        
        localStorage.setItem('mock_users', JSON.stringify(this._users));
        
        return user;
    }

    updateUser(updatedUser: User): User | undefined {
        const index = this._users.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
            if(!updatedUser.password)
                updatedUser.password = this._users[index].password;
            this._users[index] = updatedUser;
            
            localStorage.setItem('mock_users', JSON.stringify(this._users));
            
            return this._users[index];
        }
        return undefined;
    }
}