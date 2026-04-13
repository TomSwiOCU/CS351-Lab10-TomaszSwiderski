import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-greeting-card',
  templateUrl: './greeting-card.html',
  styleUrls: ['./greeting-card.css']
})
export class GreetingCardComponent {

  // @Input() marks this property as a data input from the parent component.
  // The parent will bind to it using [text]="someValue" in the template.
  @Input() text: string = '';

  // The index of this card in the parent list -- used to display "Card #N"
  @Input() index: number = 0;

  // The date this greeting was added -- displayed with the date pipe
  @Input() addedAt: Date = new Date();
}