// Clase abstracta base que no se puede instanciar directamente
export abstract class FiguraGeometrica {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Método abstracto que debe ser implementado por las clases hijas
  abstract calcularPerimetro(): number;
}

// Clase para el Círculo
export class Circulo extends FiguraGeometrica {
  radio: number;

  constructor(radio: number) {
    super('Círculo');
    this.radio = radio;
  }

  // Perímetro del círculo = 2 * π * r
  override calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}

// Clase para el Triángulo Escaleno
export class TrianguloEscaleno extends FiguraGeometrica {
  ladoA: number;
  ladoB: number;
  ladoC: number;

  constructor(ladoA: number, ladoB: number, ladoC: number) {
    super('Triángulo Escaleno');
    this.ladoA = ladoA;
    this.ladoB = ladoB;
    this.ladoC = ladoC;
  }

  // Perímetro del triángulo escaleno = ladoA + ladoB + ladoC
  override calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}

// Clase para el Triángulo Equilátero (hereda de TrianguloEscaleno)
export class TrianguloEquilatero extends TrianguloEscaleno {
  constructor(ladoA: number) {
    // Al ser equilátero, los tres lados miden lo mismo
    super(ladoA, ladoA, ladoA);
    this.nombre = 'Triángulo Equilátero';
  }
}