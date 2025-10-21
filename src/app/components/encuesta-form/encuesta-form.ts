import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-encuesta-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './encuesta-form.html',
  styles: [`
    .form-group {
      margin-bottom: 1rem;
    }
    .form-control {
      width: 100%;
      padding: 0.5rem;
      margin-top: 0.25rem;
    }
    .error {
      color: red;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    .btn {
      margin: 0.5rem;
      padding: 0.5rem 1rem;
    }
  `]
})
export class EncuestaFormComponent {
  @Output() encuestaCreada = new EventEmitter<any>();

  encuestaForm: any;

  constructor(private fb: FormBuilder) {
    this.encuestaForm = this.fb.group({
      titulo: ['', [Validators.required, this.validacionLongitudMinima(3)]],
      descripcion: ['', [Validators.required, this.validacionLongitudMinima(5)]]
    });
  }

  validacionLongitudMinima(longitud: number) {
    return (control: AbstractControl) => {
      if (!control.value) return null;
      return control.value.length < longitud 
        ? { longitudMinima: { requerido: longitud, actual: control.value.length } } 
        : null;
    };
  }

  onSubmit() {
    if (this.encuestaForm.valid) {
      this.encuestaCreada.emit(this.encuestaForm.value);
      this.encuestaForm.reset();
    }
  }
}