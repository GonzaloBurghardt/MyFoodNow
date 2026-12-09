import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { IonIcon } from '@ionic/angular';


@Component({
  imports: [IonIcon, DecimalPipe],
  selector: 'fn-rating-badge',
  template: `<ion-icon name="star-outline" aria-hidden="true" /> {{ amount() | number: '1.1-1' }}`,
  styleUrl: './rating-badge.component.scss',
})
export class RatingBadgeComponent {

  amount = input.required<number>()

}
