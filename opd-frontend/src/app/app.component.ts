import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, RouterOutlet, RouterLink],
    template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">OPD Management System</a>
        <div class="navbar-nav">
          <a class="nav-link" routerLink="/patients" routerLinkActive="active">Patients</a>
          <a class="nav-link" routerLink="/appointments" routerLinkActive="active">Appointments</a>
          <a class="nav-link" routerLink="/consultations" routerLinkActive="active">Consultations</a>
        </div>
      </div>
    </nav>
    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `,
    styles: [`
    .nav-link {
      cursor: pointer;
      margin: 0 10px;
    }
    .nav-link.active {
      font-weight: bold;
      text-decoration: underline;
    }
  `]
})
export class AppComponent {
    title = 'OPD Management System';
}
