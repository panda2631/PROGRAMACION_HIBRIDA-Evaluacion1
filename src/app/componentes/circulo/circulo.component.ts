import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Agregamos IonImg aquí abajo 👇
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonItem, IonLabel, IonInput, IonButton, IonText } from '@ionic/angular/standalone';
import { Circulo } from '../../models/figura-geometrica';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg, // <-- Agregamos IonImg aquí también
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText
  ]
})
export class CirculoComponent {
  radioStr: string = '';
  resultado: string = '';

  calcular(): void {
    const radio = parseFloat(this.radioStr);
    
    if (isNaN(radio) || radio <= 0) {
      this.resultado = 'Por favor ingrese un radio válido.';
      return;
    }

    const circulo = new Circulo(radio);
    const perimetro = circulo.calcularPerimetro();

    this.resultado = `El perímetro es ${perimetro.toFixed(2)} cm`;
  }
}