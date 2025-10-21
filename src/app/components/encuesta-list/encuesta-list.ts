import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router';
import { EncuestaFormComponent } from '../encuesta-form/encuesta-form';

@Component({
  selector: 'app-encuesta-list',
  standalone: true,
  imports: [CommonModule, RouterLink, EncuestaFormComponent],
  templateUrl: './encuesta-list.html',
  styles: [`
    .encuesta-item {
      border: 1px solid #ccc;
      padding: 1rem;
      margin: 1rem 0;
      border-radius: 4px;
    }
    .btn {
      margin: 0.5rem;
      padding: 0.5rem 1rem;
    }
  `]
})
export class EncuestaListComponent {
  encuestas$: Observable<any>;

  constructor(private store: Store<{ encuestas: any }>) {
    this.encuestas$ = this.store.select((state: any) => state.encuestas.encuestas);
  }

  onEncuestaCreada(encuestaData: any) {
    this.store.dispatch({ type: 'AGREGAR_ENCUESTA', encuesta: encuestaData });
  }

  eliminarEncuesta(id: string) {
    this.store.dispatch({ type: 'ELIMINAR_ENCUESTA', id });
  }
}