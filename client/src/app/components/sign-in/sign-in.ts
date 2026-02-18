import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatFormField, MatPrefix } from "@angular/material/form-field";
import { MatIcon } from "@angular/material/icon";
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { A11yModule } from "@angular/cdk/a11y";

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
    A11yModule
],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn {

}
