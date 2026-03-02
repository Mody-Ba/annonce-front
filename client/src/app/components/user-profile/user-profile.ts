import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user-service';
import { User } from '../../models/user';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Country } from '../../models/country';
import { State } from '../../models/state';
import { LocationService } from '../../services/location-service';
import { minLenghtArray } from '../../validators/array-validators';
import { AuthService } from '../../services/auth-service';
import { MatOption } from "@angular/material/core";
import { MatSelect } from '@angular/material/select';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    ReactiveFormsModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, CommonModule,
    MatOption, MatSelect
],
  templateUrl: './user-profile.html'
})
export class UserProfileComponent implements OnInit {
  countries: Country[] = [];
  states: State[] = [];

  private _profileForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    username: new FormControl({value: '', disabled: true}, [Validators.required, Validators.minLength(5)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phoneNumbers: new FormArray([], [Validators.required, minLenghtArray(1)]),
    addressLine: new FormControl('', [Validators.required]),
    city: new FormControl('', [Validators.required]),
    countryId: new FormControl('', [Validators.required]),
    stateId: new FormControl('', [Validators.required]),
  });

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private locationService: LocationService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.locationService.getCountries().subscribe({
      next: (data) => this.countries = data,
      error: (err) => console.error("Erreur de chargement des pays", err)
    });

    this.userService.getUser(this.authService.user()!.id).subscribe({
      next: (user) => {
        this.profileForm.patchValue(user);
        
        const phones = user.phoneNumbers ?? [];
        this.phoneNumbersFormArray.clear();
        phones.forEach(p => this.phoneNumbersFormArray.push(this.fb.control(p, Validators.required)));
      
        this.locationService.getStates(user.countryId).subscribe({
          next: (states) => {
            this.profileForm.get('stateId')?.setValue(user.stateId)
            this.states = states
          }
        })

        this.profileForm.get('countryId')?.valueChanges.subscribe(selectedCountryId => {   
          const stateControl = this.profileForm.get('stateId');
          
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
      error: (err) => console.error("Error loading profile", err)
    });
  }

  get phoneNumbersFormArray(): FormArray{
    return this._profileForm.get('phoneNumbers') as FormArray;
  }

  get profileForm(): FormGroup{
    return this._profileForm;
  }

  addPhone() {
    this.phoneNumbersFormArray.push(this.fb.control('', Validators.required));
  }

  removePhone(index: number) {
    if (this.phoneNumbersFormArray.length > 1) {
      this.phoneNumbersFormArray.removeAt(index);
    }
  }

  saveProfile() {
    if(this._profileForm.invalid){
      this._profileForm.markAllAsTouched();
      return;
    }
    const updatedUser: User = {
      id: this.authService.user()!.id,
      ...this.profileForm.getRawValue(),
    };

    this.userService.updateUser(updatedUser).subscribe({
      next: (res) => {
        alert("Profil mis à jour avec succès !");
      },
      error: (err) => console.error("Error updating profile", err)
    });
  }
}
