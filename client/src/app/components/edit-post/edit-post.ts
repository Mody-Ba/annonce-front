import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post-service';
import { Post } from '../../models/post';
import { ActivatedRoute, Router} from '@angular/router';
import { FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FormGroup } from '@angular/forms';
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

  constructor(
    private route: ActivatedRoute,
    private postService: PostService,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();

    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('idx'));
      
      this.postService.getPost(id).subscribe({
        next: (post) => {
          this.postEdit = post;
          this.postForm.patchValue(post); // Fill form with data

          const phones = post.user?.phoneNumbers ?? [];
          const formArray = this.phoneNumbers;
          formArray.clear(); 

          if (phones.length > 0) {
            phones.forEach(p => formArray.push(this.fb.control(p)));
          } else {
            formArray.push(this.fb.control('')); // At least one empty input
          }
        },
        error: (err) => console.error("Error fetching post for edit", err)
      });
    });
  }

  initForm(): void {
    this.postForm = this.fb.group({
      title: [''], shortDescription: [''], longDescription: [''],
      price: [0], city: [''], addressLine: [''], availableDate: [''],
      isActive: [''], views: [''],
      state: this.fb.group({ id: [''], countryId: [''], name: [''] }),
      country: this.fb.group({ id: [''], name: [''] }),
      user: this.fb.group({
        id: [''], username: [''], email: [''], firstName: [''], lastName: [''],
        addressLine: [''], phoneNumbers: this.fb.array([]), city: [''],
        stateId: [''], countryId: ['']
      })
    });
  }

  save(): void {
    const updatedPost: Post = {
      ...this.postEdit,
      ...this.postForm.value
    };

    this.postService.updatePost(updatedPost).subscribe({
      next: () => {
        this.router.navigate(['/users/1']);
      },
      error: (err) => console.error("Error updating post", err)
    });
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
