import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-votacion',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './votacion.html',
  styles: [`
    .votacion-item {
      border: 1px solid #ccc;
      padding: 1rem;
      margin: 1rem 0;
      border-radius: 4px;
    }
    .votacion-buttons {
      margin-top: 1rem;
    }
    .btn {
      margin: 0.5rem;
      padding: 0.5rem 1rem;
    }
    .btn-success {
      background-color: green;
      color: white;
      border: none;
      margin-right: 0.5rem;
    }
    .btn-danger {
      background-color: red;
      color: white;
      border: none;
    }
  `]
})
export class VotacionComponent {
  encuestas$: Observable<any>;

  constructor(private store: Store<{ encuestas: any }>) {
    this.encuestas$ = this.store.select((state: any) => state.encuestas.encuestas);
  }

  votarPositivo(id: string) {
    this.store.dispatch({ type: 'VOTAR_POSITIVO', id });
  }

  votarNegativo(id: string) {
    this.store.dispatch({ type: 'VOTAR_NEGATIVO', id });
  }
}