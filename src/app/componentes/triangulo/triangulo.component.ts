import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Agregamos IonImg aquí abajo 👇
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonImg, IonItem, IonLabel, IonInput, IonButton, IonText } from '@ionic/angular/standalone';
import { TrianguloEscaleno } from '../../models/figura-geometrica';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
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
export class TrianguloComponent {
  ladoAStr: string = '';
  ladoBStr: string = '';
  ladoCStr: string = '';
  resultado: string = '';

  calcular(): void {
    const a = parseFloat(this.ladoAStr);
    const b = parseFloat(this.ladoBStr);
    const c = parseFloat(this.ladoCStr);

    if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
      this.resultado = 'Por favor ingrese valores válidos para todos los lados.';
      return;
    }

    const triangulo = new TrianguloEscaleno(a, b, c);
    const perimetro = triangulo.calcularPerimetro();

    this.resultado = `El perímetro es ${perimetro.toFixed(2)}`;
  }
}