import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatPrefix } from "@angular/material/form-field";
import { MatInput } from '@angular/material/input';
import { MatIcon } from "@angular/material/icon";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [
    MatButton,
    MatFormField,
    MatInput,
    MatIcon,
    MatPrefix,
    RouterLink
],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

}
