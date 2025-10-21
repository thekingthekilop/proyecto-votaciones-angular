import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';

// Reducer
export function encuestasReducer(state: any = { encuestas: [] }, action: any) {
  switch (action.type) {
    case 'AGREGAR_ENCUESTA':
      return {
        ...state,
        encuestas: [...state.encuestas, { 
          ...action.encuesta, 
          id: Date.now().toString(), 
          votosPositivos: 0, 
          votosNegativos: 0 
        }]
      };
    case 'ELIMINAR_ENCUESTA':
      return {
        ...state,
        encuestas: state.encuestas.filter((e: any) => e.id !== action.id)
      };
    case 'VOTAR_POSITIVO':
      return {
        ...state,
        encuestas: state.encuestas.map((e: any) => 
          e.id === action.id ? { ...e, votosPositivos: e.votosPositivos + 1 } : e
        )
      };
    case 'VOTAR_NEGATIVO':
      return {
        ...state,
        encuestas: state.encuestas.map((e: any) => 
          e.id === action.id ? { ...e, votosNegativos: e.votosNegativos + 1 } : e
        )
      };
    default:
      return state;
  }
}

export const routes = [
  { path: '', redirectTo: 'encuestas', pathMatch: 'full' as const },
  { 
    path: 'encuestas', 
    loadComponent: () => import('./components/encuesta-list/encuesta-list').then(c => c.EncuestaListComponent) 
  },
  { 
    path: 'nueva-encuesta', 
    loadComponent: () => import('./components/encuesta-form/encuesta-form').then(c => c.EncuestaFormComponent) 
  },
  { 
    path: 'votar', 
    loadComponent: () => import('./components/votacion/votacion').then(c => c.VotacionComponent) 
  }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideStore({ encuestas: encuestasReducer })
  ]
};