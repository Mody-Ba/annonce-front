import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user-service';
import { User } from '../../models/user';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    ReactiveFormsModule, MatFormFieldModule, MatInputModule, 
    MatButtonModule, MatIconModule, CommonModule
  ],
  templateUrl: './user-profile.html'
})
export class UserProfileComponent implements OnInit {
  userForm!: FormGroup;
  currentUser!: User;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initForm();

    const currentUserId = 1;

    this.userService.getUser(currentUserId).subscribe({
      next: (user) => {
        this.currentUser = user;
        this.userForm.patchValue(user);
        
        const phones = user.phoneNumbers ?? [];
        this.phoneNumbers.clear();
        if (phones.length > 0) {
          phones.forEach(p => this.phoneNumbers.push(this.fb.control(p, Validators.required)));
        } else {
          this.addPhone();
        }

        this.cdr.detectChanges();
      },
      error: (err) => console.error("Error loading profile", err)
    });
  }

  initForm() {
    this.userForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      username: [{value: '', disabled: true}],
      email: ['', [Validators.required, Validators.email]],
      phoneNumbers: this.fb.array([]),
      addressLine: ['', Validators.required],
      city: ['', Validators.required],
      stateId: ['', Validators.required],
      countryId: ['', Validators.required]
    });
  }

  get phoneNumbers(): FormArray {
    return this.userForm.get('phoneNumbers') as FormArray;
  }

  addPhone() {
    this.phoneNumbers.push(this.fb.control('', Validators.required));
  }

  removePhone(index: number) {
    if (this.phoneNumbers.length > 1) {
      this.phoneNumbers.removeAt(index);
    }
  }

  saveProfile() {
    if (this.userForm.valid) {
      const updatedUser: User = {
        ...this.currentUser,
        ...this.userForm.getRawValue() 
      };

      this.userService.updateUser(updatedUser).subscribe({
        next: (res) => {
          alert("Profil mis à jour avec succès !");
        },
        error: (err) => console.error("Error updating profile", err)
      });
    } else {
      console.warn("Le formulaire est invalide ! Voici les erreurs :");
      Object.keys(this.userForm.controls).forEach(key => {
        const controlErrors = this.userForm.get(key)?.errors;
        if (controlErrors != null) {
          console.log('Champ en erreur: ' + key, controlErrors);
        }
      });
    }
  }
}
