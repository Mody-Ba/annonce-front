import { HttpRequest, HttpResponse } from "@angular/common/http";
import { MockService } from "./mockInterceptor";
import { MessageMockRepository } from "./messageMockRepository";
import { UserMockRepository } from "./userMockRepository";
import { Message } from "../models/message";
import { PostMockRepository } from "./postMockRepository";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class MessageMockService implements MockService{
    constructor(
        private messageMockRepository : MessageMockRepository,
        private userMockRepository : UserMockRepository,
        private postMockRepository : PostMockRepository
    ) {}

    handle(req: HttpRequest<any>): HttpResponse<any> {
        let match;
        console.log(req.url);

        if (req.url == "api/messages" && req.method === 'POST')
            return this.sendMessage(req.body);
        if ((match = req.url.match(/api\/messages\/user\/(\d+$)/)?.[1]))
            return this.getUserMessages(Number(match));
        if ((match = req.url.match(/api\/messages\/post\/(\d+$)/)?.[1]))
            return this.getPostMessages(Number(match));
        if ((match = req.url.match(/api\/messages\/(\d+)\/read$/)?.[1]) && req.method === 'PUT')
            return this.markMessageAsRead(Number(match));
        
        return new HttpResponse({
            status: 400,
            responseType: "error",
            body: "Invalid URL"
        });
    }

    private markMessageAsRead(msgId: number): HttpResponse<any>{
        const message = this.messageMockRepository.getMessage(msgId);
        if(!message){
            return new HttpResponse({
                status: 404,
                responseType: "error",
                body: "Message not found"
            });
        }
        this.messageMockRepository.markMessageAsRead(msgId);
        return new HttpResponse({
            status: 200,
            body: null
        });
    }

    private sendMessage(message: any): HttpResponse<any>{
        console.log(message);
        this.messageMockRepository.addMessage(message);
        return new HttpResponse({
            status: 201,
            body: message
        });
    }

    private getUserMessages(userId: number): HttpResponse<Message[]|string>{
        const user = this.userMockRepository.getUser(userId);
        if(!user){
            return new HttpResponse({
                status: 404,
                responseType: "error",
                body: "User not found"
            });
        }
        const posts = this.postMockRepository.getUserPosts(userId);
        const messages : Message[] = [];
        posts.forEach(post => {
            messages.push(...this.messageMockRepository.getMessagesForPost(post.id));
        });

        messages.forEach(msg => {
            const sender = this.userMockRepository.getUser(msg.senderId);
            msg.sender = sender ? sender : undefined;
        });

        return new HttpResponse({
            status: 200,
            body: messages
        });
    }

    private getPostMessages(postId: number): HttpResponse<Message[]|string>{
        const post = this.postMockRepository.getPost(postId);
        if(!post){
            return new HttpResponse({
                status: 404,
                responseType: "error",
                body: "Post not found"
            });
        }
        const messages = this.messageMockRepository.getMessagesForPost(postId);
        messages.forEach(msg => {
            const sender = this.userMockRepository.getUser(msg.senderId);
            msg.sender = sender ? sender : undefined;
        });
        return new HttpResponse({
            status: 200,
            body: messages
        }); 
    }
}