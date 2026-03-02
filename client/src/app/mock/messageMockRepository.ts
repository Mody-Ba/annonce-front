import { Injectable } from "@angular/core";
import { Message } from "../models/message";

@Injectable({providedIn:'root'})
export class MessageMockRepository {
    private _messages: Message[] = [
        {
            id: 1,
            senderId: 1,
            subject: 'Disponible',
            message: 'Bonjour, appartement disponible ?',
            sentDate: new Date('01/01/2026'),
            read: false,
            postId: 1
        },
        {
            id: 2,
            senderId: 1,
            subject: 'Visite',
            message: 'Peut-on visiter ?',
            sentDate: new Date('02/01/2026'),
            read: false,
            postId: 1
        }
    ];

    constructor() {
        const savedMessages = localStorage.getItem('mock_messages');
        if (savedMessages) {
            this._messages = JSON.parse(savedMessages);
            this._messages.forEach(p => {
                p.sentDate = new Date(p.sentDate)
            })
        }
    }

    getMessage(id: number): Message | undefined {
        return this._messages.find(m => m.id === id);
    }

    markMessageAsRead(id: number): void {
        const message = this.getMessage(id);
        if(message){
            message.read = true;

            localStorage.setItem('mock_messages', JSON.stringify(this._messages));
        }
    }

    addMessage(message: Message): void {
        this._messages.push(message);
        localStorage.setItem('mock_messages', JSON.stringify(this._messages));
    }

    getMessagesForPost(postId: number): Message[] {
        return this._messages.filter(m => m.postId === postId);
    }
}
