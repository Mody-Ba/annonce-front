
import { Component, inject, OnInit } from '@angular/core';
import { Post } from '../../models/post';
import { ActivatedRoute, Router, RouterLink} from '@angular/router';
import { FormArray, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { MatError, MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MatOption } from '@angular/material/core';
import { PostService } from '../../services/post-service';
import { AuthService } from '../../services/auth-service';
import { MatIcon } from "@angular/material/icon";
import { minLenghtArray } from '../../validators/array-validators';
import { Country } from '../../models/country';
import { State } from '../../models/state';
import { MatSelect } from '@angular/material/select';
import { LocationService } from '../../services/location-service';
import { User } from '../../models/user';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-edit-post',
  imports: [
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButton,
    MatFormField,
    MatInputModule,
    MatIcon,
    MatPrefix,
    RouterLink,
    MatError,
    MatSelect,
    MatOption,
    MatCheckboxModule
],
  templateUrl: './edit-post.html',
  styleUrl: './edit-post.css',
})
export class EditPost implements OnInit{
  private authService: AuthService = inject(AuthService);
  imageSlots: number = 8;
  today: Date = new Date();
  post: Post | undefined;
  countries: Country[] = [];
  states: State[] = [];

  constructor(
    private route: ActivatedRoute,
    private postService: PostService,
    private router: Router,
    private locationService: LocationService
  ) {}

  private _postFormGroup = new FormGroup({
    title: new FormControl(null, [Validators.required, Validators.minLength(10)]),
    price: new FormControl(null, [Validators.required, Validators.min(0)]),
    addressLine: new FormControl(null, [Validators.required]),
    city: new FormControl(null, [Validators.required]),
    countryId: new FormControl(null, [Validators.required]),
    stateId: new FormControl(null, [Validators.required]),
    availableDate: new FormControl(null, [Validators.required]),
    shortDescription: new FormControl(null, [Validators.required, Validators.minLength(15)]),
    longDescription: new FormControl(null, [Validators.required, Validators.minLength(30)]),
    images: new FormArray([], [minLenghtArray(1)]),
    isActive: new FormControl(null)
  });

  get user(): User{
    return this.authService.user()!;
  }

  get imagesFormArray(): FormArray{
    return this._postFormGroup.get('images') as FormArray;
  }

  get postFormGroup(): FormGroup{
    return this._postFormGroup;
  }

  get slots(): number[]{
    return Array(Math.max(this.imageSlots/2, this.imagesFormArray.length)).fill(0);
  }
  
  ngOnInit(): void {
    this.locationService.getCountries().subscribe({
      next: (data) => this.countries = data,
      error: (err) => console.error("Erreur de chargement des pays", err)
    });

    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('postIdx'));
      
      this.postService.getPost(id).subscribe({
        next: (post) => {
          this.post = post;
          this.post.images.forEach(i => {
            this.imagesFormArray.push(new FormControl(i));
          });     
          this.postFormGroup.patchValue(post);

          this.locationService.getStates(post.countryId).subscribe({
            next: (states) => {
              this.postFormGroup.get('stateId')?.setValue(post.stateId)
              this.states = states
            }
          })

          this._postFormGroup.get('countryId')?.valueChanges.subscribe(selectedCountryId => {   
            console.log(1);
            const stateControl = this._postFormGroup.get('stateId');
            
            stateControl?.setValue(null);
            this.states = []; 

            if (selectedCountryId) {
              stateControl?.enable();
              this.locationService.getStates(selectedCountryId).subscribe({
                next: (data) => this.states = data,
                error: (err) => console.error("Erreur de chargement des provinces", err)
              });
            } else {
              stateControl?.disable();
            }
          });
        },
        error: (err) => console.error("Error fetching post for edit", err)
      });
    });
  }

  mockAddImage(){
    const imgs: string[] = ["app1.jpg", "app2.jpg", "app3.jpg", "app4.jpg"]

    const imgIdx = Math.floor(Math.random() * imgs.length)

    this.imagesFormArray.push(new FormControl(imgs[imgIdx]));
  }

  removeImage(index: number) {
    this.imagesFormArray.removeAt(index);
  }

  save(): void {
    const updatedPost: Post = {
      ...this.post,
      ...this.postFormGroup.value
    };

    this.postService.updatePost(updatedPost).subscribe({
      next: () => {
        this.router.navigate(['/users/', this.authService.user()?.id]);
      },
      error: (err) => console.error("Error updating post", err)
    });
  }
}
