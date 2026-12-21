import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonImg, IonInput, IonButton, IonText
} from '@ionic/angular';
import { TrianguloEscaleno } from '../modelo/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [NgIf, FormsModule, IonCard, IonCardHeader, IonCardTitle,
            IonCardSubtitle, IonCardContent, IonImg, IonInput, IonButton, IonText],
})
export class TrianguloComponent {
  ladoA: number | null = null;   // los tres lados que escribe el usuario
  ladoB: number | null = null;
  ladoC: number | null = null;
  perimetro = 0;                 // resultado del cálculo
  mostrarResultado = false;      // controla si se ve el resultado (*ngIf)

  calcular() {
    // Validación simple: los tres lados deben ser números positivos
    if (
      this.ladoA === null || this.ladoB === null || this.ladoC === null ||
      Number(this.ladoA) <= 0 || Number(this.ladoB) <= 0 || Number(this.ladoC) <= 0
    ) {
      this.mostrarResultado = false;
      return;
    }
    // Se usa la clase TrianguloEscaleno del modelo (jerarquía del UML)
    const triangulo = new TrianguloEscaleno(
      Number(this.ladoA), Number(this.ladoB), Number(this.ladoC)
    );
    this.perimetro = Number(triangulo.calcularPerimetro().toFixed(2));
    this.mostrarResultado = true;
  }
}