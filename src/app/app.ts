import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Veterinaria } from './veterinaria/veterinaria';

@Component({
  imports: [RouterOutlet, Veterinaria],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('veterinaria_Steban');
}
