import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatPrefix, MatError } from "@angular/material/form-field";
import { MatInput } from '@angular/material/input';
import { MatIcon } from "@angular/material/icon";
import { Router, RouterLink } from "@angular/router";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { form } from '@angular/forms/signals';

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
  
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}
  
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


  onLogin() {
    if (this._loginForm.valid) {
      console.log("Simulating login for Jalon I with:", this._loginForm.value);
      
      this.authService.authenticate({
        username: this._loginForm.value.username,
        password: this._loginForm.value.password
      }).subscribe({
        next: (response) => {
          if(response){
            this.router.navigate(['./users/', this.authService.user()?.id]);
          }else{
            this._loginForm.setErrors({ invalidCredentials: true });
          }
        },
        error: (error) => console.error("Authentication failed:", error)
      });

    }
  }
}
