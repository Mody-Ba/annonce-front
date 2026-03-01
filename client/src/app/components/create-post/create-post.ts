import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { MatSelect, MatOption } from "@angular/material/select";
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { minLenghtArray } from '../../validators/array-validators';
import { State } from '../../models/state';
import { Image } from '../../models/image';
import { LocationService } from '../../services/location-service';
import { Country } from '../../models/country';
import { Post, PostCreationDTO } from '../../models/post';
import { AuthService } from '../../services/auth-service';
import { PostService } from '../../services/post-service';

@Component({
  selector: 'app-create-post',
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
    MatOption
],
  templateUrl: './create-post.html',
  styleUrl: './create-post.css',
})

export class CreatePost implements OnInit{
  imageSlots: number = 8;
  images: string[] = [];
  today: Date = new Date();
  countries: Country[] = [];
  states: State[] = [];
  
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
  });
  
  constructor(
    private locationService: LocationService,
    private authService: AuthService,
    private postService: PostService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.locationService.getCountries().subscribe({
      next: (data) => this.countries = data,
      error: (err) => console.error("Erreur de chargement des pays", err)
    });

    this._postFormGroup.get('countryId')?.valueChanges.subscribe(selectedCountryId => {   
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
  }
  
  get imagesFormArray(): FormArray{
    return this._postFormGroup.get('images') as FormArray;
  }

  get postFormGroup(): FormGroup{
    return this._postFormGroup;
  }

  get slots(): number[]{
    return Array(Math.max(this.imageSlots/2, this.images.length)).fill(0);
  }

  mockAddImage(){
    const imgs: string[] = ["app1.jpg", "app2.jpg", "app3.jpg", "app4.jpg"]

    const imgIdx = Math.floor(Math.random() * imgs.length)

    this.images.push(imgs[imgIdx]);
    this.imagesFormArray.push(new FormControl(imgs[imgIdx]));
  }

  removeImage(index: number) {
    this.images.splice(index, 1);
    this.imagesFormArray.removeAt(index);
  }

  onSubmit(){
    if(this._postFormGroup.invalid){
      this._postFormGroup.markAllAsTouched();
      return;
    }

    const formValues = this._postFormGroup.getRawValue();

    const newPost: PostCreationDTO = {
      userId: this.authService.user()!.id,
      title: formValues.title!,
      price: formValues.price!,
      addressLine: formValues.addressLine!,
      city: formValues.city!,
      countryId: formValues.countryId!,
      stateId: formValues.stateId!,
      availableDate: formValues.availableDate!,
      shortDescription: formValues.shortDescription!,
      longDescription: formValues.longDescription!,
      images: this.images,
    };

    this.postService.createPost(newPost).subscribe({
      next: (post) => {
        this.router.navigate(['users/', this.authService.user()!.id]);
      },
      error: (err) => {
        console.error("Erreur lors de la création du post", err);
      }
    });
  }
}
