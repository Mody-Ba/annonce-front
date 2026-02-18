import { Injectable } from "@angular/core";
import { Post } from "../models/post";

@Injectable({
    providedIn: 'root'
})
export class PostMockRepository{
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
        countryId: "CA",
    }];

    getPosts() : Post[]{
        return this._posts;
    }

    getPost(postId: number) : Post | undefined{
        return this._posts.find(p => p.id == postId);
    }

    getUserPosts(userId: number) : Post[]{
        return this._posts.filter(p => p.userId === userId) ?? [];
    }
}