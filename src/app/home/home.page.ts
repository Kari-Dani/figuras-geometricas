import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonItem,
  IonSelect, IonSelectOption
} from '@ionic/angular';
import { CirculoComponent } from '../circulo/circulo.component';
import { TrianguloComponent } from '../triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  // Aquí se importan los componentes propios y los de Ionic que usa el HTML
  imports: [NgIf, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent,
            IonItem, IonSelect, IonSelectOption, CirculoComponent, TrianguloComponent],
})
export class HomePage {
  // Guarda la figura elegida en el ion-select ('circulo' o 'triangulo')
  figuraSeleccionada = '';
}
