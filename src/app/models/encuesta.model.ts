export interface Encuesta {
  id: number;
  pregunta: string;
  opciones: Opcion[];
  fechaCreacion: Date;
}

export interface Opcion {
  id: number;
  texto: string;
  votosPositivos: number;
  votosNegativos: number;
}

export interface VotoPayload {
  encuestaId: number;
  opcionId: number;
  tipo: 'positivo' | 'negativo';
}