import {Component, OnInit} from '@angular/core';
import {Post} from '../../models/post';
import {ActivatedRoute, Router} from '@angular/router';
import { FormBuilder, ReactiveFormsModule} from '@angular/forms';
import {FormGroup} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { PostService } from '../../services/post-service';

@Component({
  selector: 'app-edit-post',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    CommonModule
  ],
  templateUrl: './edit-post.html',
  styleUrl: './edit-post.css',
})
export class EditPost implements OnInit{

  post: Post | undefined;
  postForm!:FormGroup

  constructor(
    private route :ActivatedRoute,
    private postService: PostService,
    private fb:FormBuilder,
    private router:Router
  ) {}

  ngOnInit():void {
    this.route.paramMap.subscribe(params=>{
      const id  = Number(params.get('idx'));
      const res = this.postService.getPost(id);

      this.postForm = this.fb.group({
        title: [''],
        shortDescription: [''],
        longDescription: [''],
        price: [0],
        city: [''],
        addressLine: [''],
        availableDate: [''],
        isActive: [''],
        views:[''],

        state:this.fb.group ({
          id: [''],
          countryId: [''],
          name: ['']
        }),

        country: this.fb.group({
          id: [''],
          name: ['']
        }),

        user: this.fb.group({
          id: [''],
          username: [''],
          email:[''],
          firstName:[''],
          lastName: [''],
          addressLine:[''],
          phoneNumbers:this.fb.array([
            this.fb.control('')
          ]),
          city: [''],
          stateId: [''],
          countryId: ['']
        })

      });

      res.subscribe({
        next: val => {
          this.post = val;
          this.postForm.patchValue(val);
        }
      });

      // const phones = this.postEdit?.user?.phoneNumbers ?? [];

      // if (phones && phones.length) {
      //   const formArray = this.phoneNumbers;
      //   formArray.clear(); // on vide d'abord

      //   phones.forEach(p => {
      //     formArray.push(this.fb.control(p));
      //   });


      // }}

    })
  }

  save(): void {

    const updatedPost: Post = {
      ...this.post,
      ...this.postForm.value
    };

    this.postService.updatePost(updatedPost);

    this.router.navigate(['/']);

  }


  // //fonction pour acceder au formulaire
  // get phoneNumbers(): FormArray {
  //   return this.postForm.get('user.phoneNumbers') as FormArray;
  // }
  // //pour ajouter un numero
  // addPhone() {
  //   this.phoneNumbers.push(this.fb.control(''));
  // }


}
