import {Component, OnInit} from '@angular/core';
import {PostMockService} from '../../mock/postMockService';
import {Post} from '../../models/post';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {HttpResponse} from '@angular/common/http';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {FormGroup} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-edit-post',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule

  ],
  templateUrl: './edit-post.html',
  styleUrl: './edit-post.css',
})
export class EditPost implements OnInit{

  postEdit!:Post;
  postForm!:FormGroup

  constructor(private route :ActivatedRoute, private postMockService:PostMockService ) {}

  ngOnInit():void {
    this.route.paramMap.subscribe(params=>{
      const id  =Number(params.get('idx'));
      const reponse: HttpResponse<Post> = this.postMockService.getPost(id);
      this.postEdit=reponse.body!


        this.postForm = new FormGroup({
          title: new FormControl(''),
          shortDescription: new FormControl(''),
          longDescription: new FormControl(''),
          price: new FormControl(0),
          city: new FormControl(''),
          addressLine: new FormControl(''),
          availableDate: new FormControl(),
          isActive: new FormControl(false),
          views: new FormControl(0),

          state: new FormGroup({
            id: new FormControl(),
            countryId: new FormControl(),
            name: new FormControl()
          }),

          country: new FormGroup({
            id: new FormControl(''),
            name: new FormControl('')
          }),

          user: new FormGroup({
            id: new FormControl(0),
            username: new FormControl(''),
            email: new FormControl(''),
            firstName: new FormControl(''),
            lastName: new FormControl(''),
            addressLine: new FormControl(''),
            phoneNumber: new FormControl(''),
            city: new FormControl(''),
            stateId: new FormControl(''),
            countryId: new FormControl('')
          })

        });




      }

    )
  }


  save() {

  }
}
