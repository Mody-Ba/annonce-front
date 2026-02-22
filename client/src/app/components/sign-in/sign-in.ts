import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatError, MatFormField, MatPrefix } from "@angular/material/form-field";
import { MatIcon } from "@angular/material/icon";
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-sign-in',
  imports: [
    MatFormField,
    MatIcon,
    MatPrefix,
    MatInput,
    MatSelect,
    MatButton,
    RouterLink,
    MatDivider,
    MatError,
    ReactiveFormsModule
],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn {
  private _signInFormGroup: FormGroup = new FormGroup({
    firstName: new FormControl(null, [
      Validators.required,
      Validators.minLength(2)
    ]),
    lastName: new FormControl(null, [
      Validators.required,
      Validators.minLength(2)
    ]),
    username: new FormControl(null, [
      Validators.required,
      Validators.minLength(5)
    ]),
    email: new FormControl(null, [
      Validators.required,
      Validators.email
    ]),
    phoneNumber: new FormControl(null, [
      Validators.required
    ]),
    addressLine: new FormControl(null, [
      Validators.required
    ]),
    countryId: new FormControl(null, [
      Validators.required
    ]),
    stateId: new FormControl(null, [
      Validators.required
    ]),
    password: new FormControl(null, [
      Validators.required
    ]),
    passwordConfirmation: new FormControl(null, [
      Validators.required
    ])
  });

  public get signInFormGroup(): FormGroup {
    return this._signInFormGroup;
  }
}
