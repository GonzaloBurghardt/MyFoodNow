import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, removeOutline } from 'ionicons/icons';

@Component({
  imports: [IonButton, IonIcon],
  selector: 'fn-quantity-stepper',
  template: `
    <ion-button fill="clear" size="small" (click)="decrement()">
      <ion-icon slot="icon-only" name="remove-outline" />
    </ion-button>

    <span>{{ quantity() }}</span>

    <ion-button fill="clear" size="small" (click)="increment()">
      <ion-icon slot="icon-only" name="add-outline" />
    </ion-button>
  `,
  styleUrl: './quantitystepper.component.scss',
})
export class QuantityStepperComponent {
  quantity = input.required<number>();
  label = input.required<string>();
  quantityChange = output<number>();

  constructor() {
    addIcons({ addOutline, removeOutline });
  }

  decrement(): void {
    if (this.quantity() > 0) {
      this.quantityChange.emit(this.quantity() - 1);
    }
  }

  increment(): void {
    this.quantityChange.emit(this.quantity() + 1);
  }
}