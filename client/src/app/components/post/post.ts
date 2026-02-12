import { Component } from '@angular/core';
import { Post } from '../../models/post';
import {RouterLink} from "@angular/router";


@Component({
  selector: 'app-post',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './post.html',
  styleUrl: './post.css',
})
export class PostComponent {

  postList: Post[] = [];

  constructor() {

    this.postList = [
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
        state: {id: 'QC', name: 'Québec',countryId: 'CA'},
        countryId: 'CA',
        country: {id: 'CA', name: 'Canada'},
        user: {
          id: 10,
          username: 'mody',
          email: 'mody@gmail.com',
          firstName: 'Mody',
          lastName: 'Ba',
          addressLine: '123 Rue Principale',
          city: 'Montréal',
          stateId: 'QC',
          state: { id: 'QC',
            name: 'Québec',
            countryId: 'CA' },
          countryId: 'CA',
          country: { id: 'CA', name: 'Canada' }

        }
      }
    ];


    this.postList = [
      {
        id: 2,
        userId: 11,
        title: 'Appartement à louer',
        shortDescription: 'Beau 4 1/2',
        longDescription: 'Appartement a montreal',
        price: 1300,
        availableDate: new Date(),
        isActive: true,
        views: 151,
        addressLine: '122 Rue de la madeline',
        city: 'Montréal',
        stateId: 'QC',
        state: {id: 'QC', name: 'Québec',countryId: 'CA'},
        countryId: 'CA',
        country: {id: 'CA', name: 'Canada'},
        user: {
          id: 10,
          username: 'jean',
          email: 'jean@gmail.com',
          firstName: 'Jean',
          lastName: 'bure',
          addressLine: '122 Rue de la madeline',
          city: 'Montréal',
          stateId: 'QC',
          state: { id: 'QC',
            name: 'Québec',
            countryId: 'CA' },
          countryId: 'CA',
          country: { id: 'CA', name: 'Canada' }

        }
      }
    ];



  }




}
