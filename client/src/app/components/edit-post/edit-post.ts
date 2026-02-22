import {Component, OnInit} from '@angular/core';
import {PostMockService} from '../../mock/postMockService';
import {Post} from '../../models/post';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {HttpResponse} from '@angular/common/http';
import {FormArray, FormBuilder, FormControl, ReactiveFormsModule} from '@angular/forms';
import {FormGroup} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';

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

  postEdit!:Post;
  postForm!:FormGroup

  constructor(private route :ActivatedRoute, private postMockService:PostMockService
              ,private fb:FormBuilder,private router:Router) {}

  ngOnInit():void {
    this.route.paramMap.subscribe(params=>{
      const id  =Number(params.get('idx'));
      const reponse: HttpResponse<Post> = this.postMockService.getPost(id);
      this.postEdit=reponse.body!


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
      this.postForm.patchValue(this.postEdit);
      //this.postForm.get('title')?.setValue('Appartement a louer au centre');

      const phones = this.postEdit?.user?.phoneNumbers ?? [];

      if (phones && phones.length) {
        const formArray = this.phoneNumbers;
        formArray.clear(); // on vide d'abord

        phones.forEach(p => {
          formArray.push(this.fb.control(p));
        });


      }}

    )
  }

  save(): void {

    const updatedPost: Post = {
      ...this.postEdit,
      ...this.postForm.value
    };

    this.postMockService.updatePost(updatedPost);

    this.router.navigate(['/']);

  }


  //fonction pour acceder au formulaire
  get phoneNumbers(): FormArray {
    return this.postForm.get('user.phoneNumbers') as FormArray;
  }
  //pour ajouter un numero
  addPhone() {
    this.phoneNumbers.push(this.fb.control(''));
  }


}
