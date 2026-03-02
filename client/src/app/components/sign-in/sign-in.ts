import { Component, OnInit } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatError, MatFormField, MatPrefix } from "@angular/material/form-field";
import { MatIcon } from "@angular/material/icon";
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { MatOption } from '@angular/material/core';
import { RouterLink } from '@angular/router';
import { AbstractControl, ValidationErrors, ValidatorFn, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user-service';
import { User } from '../../models/user';
import { LocationService } from '../../services/location-service';
import { Country } from '../../models/country';
import { State } from '../../models/state';

export const passwordMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirmPasswordControl = group.get('passwordConfirmation');

  if (confirmPasswordControl) {
    if (password !== confirmPasswordControl.value) {
      confirmPasswordControl.setErrors({ ...confirmPasswordControl.errors, passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      if (confirmPasswordControl.hasError('passwordMismatch')) {
        const errors = { ...confirmPasswordControl.errors };
        delete errors['passwordMismatch'];
        confirmPasswordControl.setErrors(Object.keys(errors).length ? errors : null);
      }
    }
  }
  return null;
};

@Component({
  selector: 'app-sign-in',
  imports: [
    MatFormField,
    MatIcon,
    MatPrefix,
    MatInput,
    MatSelect,
    MatOption,
    MatButton,
    RouterLink,
    MatDivider,
    MatError,
    ReactiveFormsModule
],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn implements OnInit {
  countries: Country[] = [];
  states: State[] = [];

  private _signInFormGroup: FormGroup = new FormGroup({
    firstName: new FormControl(null, [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl(null, [Validators.required, Validators.minLength(2)]),
    username: new FormControl(null, [Validators.required, Validators.minLength(5)]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    phoneNumber: new FormControl(null, [Validators.required]),
    addressLine: new FormControl(null, [Validators.required]),
    city: new FormControl(null, [Validators.required]),
    countryId: new FormControl(null, [Validators.required]),
    stateId: new FormControl({value: null, disabled: true}, [Validators.required]),
    password: new FormControl(null, [Validators.required]),
    passwordConfirmation: new FormControl(null, [Validators.required])
  }, 
  { validators: passwordMatchValidator }
  );

  public get signInFormGroup(): FormGroup {
    return this._signInFormGroup;
  }

  constructor(
    private locationService: LocationService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.locationService.getCountries().subscribe({
      next: (data) => this.countries = data,
      error: (err) => console.error("Erreur de chargement des pays", err)
    });

    this._signInFormGroup.get('countryId')?.valueChanges.subscribe(selectedCountryId => {
      
      const stateControl = this._signInFormGroup.get('stateId');
      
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

  onSubmit() {
    if (this._signInFormGroup.invalid) {
      this._signInFormGroup.markAllAsTouched();
      return;
    }

    const formValues = this._signInFormGroup.getRawValue();
    
    const newUser: User = {
      ...formValues,
      phoneNumbers: [formValues.phoneNumber]
    };

    this.userService.createUser(newUser).subscribe({
      next: () => {
        alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");
        this.router.navigate(['/login']);
      },
      error: (err) => console.error("Erreur lors de l'inscription", err)
    });
  }
}
