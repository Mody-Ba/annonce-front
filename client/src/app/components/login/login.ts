import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatPrefix, MatError } from "@angular/material/form-field";
import { MatInput } from '@angular/material/input';
import { MatIcon } from "@angular/material/icon";
import { Router, RouterLink } from "@angular/router";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    MatButton,
    MatFormField,
    MatInput,
    MatIcon,
    MatPrefix,
    RouterLink,
    MatError
],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private _loginForm: FormGroup = new FormGroup({
    username: new FormControl(null, [
      Validators.required,
    ]),
    password: new FormControl(null, [
      Validators.required
    ])
  });

  public get loginForm(): FormGroup {
    return this._loginForm;
  }

  constructor(private router: Router) {}

  onLogin() {
    if (this._loginForm.valid) {
      console.log("Simulating login for Jalon I with:", this._loginForm.value);
      
      localStorage.setItem('isLoggedIn', 'true');

      this.router.navigate(['/users/1']);
    }
  }
}
