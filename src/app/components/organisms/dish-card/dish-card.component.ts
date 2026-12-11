import { Component, input, output } from '@angular/core';
import { Dish } from '../../../models/dish.model';
import { QuantityStepperComponent } from '../../molecules/quantity-stepper/quantity-stepper.component';
import { IonNote } from '@ionic/angular';
import { PriceTagComponent } from '../../atoms/price-tag/price-tag.component';

@Component({
  imports: [PriceTagComponent, QuantityStepperComponent, IonNote],
  selector: 'fn-dish-card',
  styleUrl: './dish-card.component.scss',
  templateUrl: './dish-card.component.html',
})
export class DishCardComponent {
  dish = input.required<Dish>();
  quantity = input(0);

  quantityChange = output<number>();

  oppne= output<void>();


}
