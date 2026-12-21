import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonImg, IonInput, IonButton, IonText
} from '@ionic/angular';
import { Circulo } from '../modelo/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  // Todo lo que se use en el HTML debe declararse aquí
  imports: [NgIf, FormsModule, IonCard, IonCardHeader, IonCardTitle,
            IonCardSubtitle, IonCardContent, IonImg, IonInput, IonButton, IonText],
})
export class CirculoComponent {
  radio: number | null = null;   // valor que escribe el usuario
  perimetro = 0;                 // resultado del cálculo
  mostrarResultado = false;      // controla si se ve el resultado (*ngIf)

  calcular() {
    // Validación simple: el radio debe ser un número positivo
    if (this.radio === null || Number(this.radio) <= 0) {
      this.mostrarResultado = false;
      return;
    }
    // Se usa la clase Circulo creada en la jerarquía del UML
    const circulo = new Circulo(Number(this.radio));
    this.perimetro = Number(circulo.calcularPerimetro().toFixed(2));
    this.mostrarResultado = true;
  }
}