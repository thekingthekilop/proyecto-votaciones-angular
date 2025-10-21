import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <nav class="navbar">
      <a routerLink="/encuestas" routerLinkActive="active">Encuestas</a>
      <a routerLink="/nueva-encuesta" routerLinkActive="active">Nueva Encuesta</a>
      <a routerLink="/votar" routerLinkActive="active">Votación</a>
    </nav>

    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .navbar {
      background: #007bff;
      padding: 1rem;
      margin-bottom: 2rem;
    }
    .navbar a {
      color: white;
      margin-right: 1rem;
      text-decoration: none;
    }
    .navbar a.active {
      font-weight: bold;
      text-decoration: underline;
    }
    .container {
      padding: 1rem;
    }
  `]
})
export class AppComponent {
  title = 'proyecto-votaciones';
}