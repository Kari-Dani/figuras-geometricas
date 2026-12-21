// Clase abstracta: no se puede instanciar, solo sirve de base
export abstract class FiguraGeometrica {
  constructor(private nombre: string) {}

  // Cada clase hija está obligada a escribir su propia versión
  abstract calcularPerimetro(): number;
}