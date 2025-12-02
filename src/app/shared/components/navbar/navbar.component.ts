import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    @if (authService.isLoggedIn$ | async) {
      <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container">
          <a routerLink="/courses" class="navbar-brand">SmartLearn LMS</a>
          <div class="d-flex">
            <button (click)="logout()" class="btn btn-danger">Logout</button>
          </div>
        </div>
      </nav>
    }
  `,
    styles: []
})
export class NavbarComponent {
    constructor(public authService: AuthService) { }

    logout() {
        this.authService.logout();
    }
}
