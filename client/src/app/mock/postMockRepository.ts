import { Injectable } from "@angular/core";
import { Post, PostCreationDTO } from "../models/post";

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
            images: [
                "app1.jpg"
            ],
            availableDate: new Date(2026, 0, 1),
            isActive: true,
            views: 5,
            addressLine: "123 Rue Principale",
            city: "Montréal",
            stateId: "QC",
            countryId: "CA",
        },
        {
            id: 2,
            userId: 1,
            title: 'Appartement à louer 2',
            shortDescription: 'Beau 3½ au centre-ville',
            longDescription: 'Grand appartement lumineux proche des services',
            price: 900,
            images: [
                "app2.jpg",
                "app3.jpg",
                "app4.jpg"
            ],
            availableDate: new Date(2026, 0, 1),
            isActive: true,
            views: 5,
            addressLine: "123 Rue Principale",
            city: "Montréal",
            stateId: "QC",
            countryId: "CA",
        }
    ];

    constructor() {
        const savedPosts = localStorage.getItem('mock_posts');
        if (savedPosts) {
            this._posts = JSON.parse(savedPosts);
            this._posts.forEach(p => {
                p.availableDate = new Date(p.availableDate)
            })
        }
    }

    viewPost(postId: number) : boolean {
        const index = this._posts.findIndex(p => p.id === postId);
        if(index !== -1){
            this._posts[index].views += 1;
            localStorage.setItem('mock_posts', JSON.stringify(this._posts));
            return true;
        }
        return false;
    }

    getActivePosts() : Post[]{
        return this._posts.filter(p => p.isActive);
    }

    getPost(postId: number) : Post | undefined{
        return this._posts.find(p => p.id == postId);
    }

    getUserPosts(userId: number) : Post[]{
        return this._posts.filter(p => p.userId === userId) ?? [];
    }

    updatePost(updatedPost: Post) : Post | undefined {
        const index = this._posts.findIndex(p => p.id === updatedPost.id);
        if (index !== -1) {
            this._posts[index] = updatedPost;
            localStorage.setItem('mock_posts', JSON.stringify(this._posts));
            
            return this._posts[index];
        }

        return undefined;
    }

    createPost(post: PostCreationDTO) : Post {
        const newPost: Post = {
            ...post,
            id: this._posts.length > 0 ? Math.max(...this._posts.map(p => p.id)) + 1 : 1,
            isActive: true,
            views: 0
        }
        this._posts.push(newPost);
        localStorage.setItem('mock_posts', JSON.stringify(this._posts));

        return newPost;
    }
}
