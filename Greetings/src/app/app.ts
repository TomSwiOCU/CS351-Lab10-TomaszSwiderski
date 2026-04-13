import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GreetingCard } from './greeting-card/greeting-card';
import { GreetingForm } from './greeting-form/greeting-form';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Greetings');
}
