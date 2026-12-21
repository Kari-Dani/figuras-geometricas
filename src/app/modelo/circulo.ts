import { FiguraGeometrica } from './figura-geometrica';

export class Circulo extends FiguraGeometrica {
  constructor(private radio: number) {
    super('Círculo'); // le pasa el nombre a la clase madre
  }

  calcularPerimetro(): number {
    return 2 * Math.PI * this.radio; // P = 2 · π · radio
  }
}