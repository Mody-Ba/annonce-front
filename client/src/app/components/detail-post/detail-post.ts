import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Post } from '../../models/post';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail-post.html'
})
export class DetailPost implements OnInit {

  post!: Post;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    const index = Number(this.route.snapshot.paramMap.get('idx'));

    const posts: Post[] = [
      {
        id: 1,
        userId: 10,
        title: 'Appartement à louer',
        shortDescription: 'Beau 3 1/2',
        longDescription: 'Appartement spacieux centre-ville',
        price: 1200,
        availableDate: new Date(),
        isActive: true,
        views: 150,
        addressLine: '123 Rue Principale',
        city: 'Montréal',
        stateId: 'QC',
        state: { id: 'QC', name: 'Québec', countryId: 'CA' },
        countryId: 'CA',
        country: { id: 'CA', name: 'Canada' }
      }
    ];

    this.post = posts[index];
  }
}
