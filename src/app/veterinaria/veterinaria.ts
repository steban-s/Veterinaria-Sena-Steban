import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
  interface Mascotas {
    id: number;
    nombre: string;
    peso: number;
    especie: string;
  }

@Component({
  imports: [FormsModule],
  selector: 'app-veterinaria',
  styleUrl: './veterinaria.css',
  templateUrl: './veterinaria.html',
})
export class Veterinaria {
  nombre = '';
  peso: number | null = null;
  especie = '';
  error = '';
  mascotas: Mascotas[] = [];
  siguienteId = 1;
  total = 0;
  pesoAlto = 0;
  pesoBajo = 0;

  registrar() {
    if (!this.nombre.trim()) {
      this.error = 'El nombre de la mascota es obligatorio.';
      return;
    }
    if (this.peso === null || this.peso <= 0) {
      this.error = 'El peso debe ser un número mayor que 0.';
      return;
    }
    if (!this.especie) {
      this.error = 'Debe seleccionar una especie.';
      return;
    }

    this.mascotas.push({
      id: this.siguienteId++,
      nombre: this.nombre,
      peso: this.peso,
      especie: this.especie
    });

    this.total = this.mascotas.length;
    this.pesoAlto = this.mascotas.filter(m => m.peso >= 10).length;
    this.pesoBajo = this.mascotas.filter(m => m.peso < 10).length;

    this.nombre = '';
    this.peso = null;
    this.especie = '';
    this.error = '';
  }

  eliminar(id: number) {
    this.mascotas = this.mascotas.filter(m => m.id !== id);

    this.total = this.mascotas.length;
    this.pesoAlto = this.mascotas.filter(m => m.peso >= 10).length;
    this.pesoBajo = this.mascotas.filter(m => m.peso < 10).length;
  }
}

