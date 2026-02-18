import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-user-data-layout',
  imports: [
    RouterOutlet,
    RouterModule,
    MatSidenavModule,
    MatTabsModule,
    MatIcon,
    MatButton
  ],
  templateUrl: './user-data-layout.html',
  styleUrl: './user-data-layout.css',
})
export class UserDataLayout {
  activeLink: string = './users/1';
}
