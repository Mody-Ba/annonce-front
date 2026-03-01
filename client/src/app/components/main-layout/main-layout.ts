import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatSidenavContainer, MatSidenav } from "@angular/material/sidenav";
import { BreakpointObserver } from '@angular/cdk/layout';
import { filter } from 'rxjs';
import { AuthService } from '../../services/auth-service';

@Component({
  standalone: true,
  selector: 'app-main-layout',
  imports: [
    RouterOutlet,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatSidenavContainer,
    MatSidenav
],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout implements OnInit{
  @ViewChild(MatSidenav) sidenav!: MatSidenav

  private authService: AuthService = inject(AuthService);
  readonly isAuthenticated = this.authService.isAuthenticated;
  readonly user = this.authService.user;

  constructor(
    private breakpointObserver: BreakpointObserver
  ) {}
  
  ngOnInit(): void {
    this.breakpointObserver.observe(['(max-width:640px)'])
      .pipe(filter(res => !!this.sidenav))
      .subscribe(res =>{
        if(!res.matches)
          this.sidenav.close()
      })
  }

  logout(){
    this.authService.logout();
  }
}
