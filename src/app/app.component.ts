import { Component } from '@angular/core';
import { Mascota } from './mascota.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  // ── Estado de la UI ──────────────────────────────────────────────────
  mostrarFormulario: boolean = false;
  modoEdicion: boolean = false;
  busqueda: string = '';
  mensajeExito: string = '';

  // ── Datos ────────────────────────────────────────────────────────────
  mascotas: Mascota[] = [
    { id: 1, nombre: 'Luna',   especie: 'Perro',   edad: 3 },
    { id: 2, nombre: 'Michi',  especie: 'Gato',    edad: 5 },
    { id: 3, nombre: 'Perico', especie: 'Loro',    edad: 2 },
    { id: 4, nombre: 'Nemo',   especie: 'Pez',     edad: 1 },
  ];

  especiesDisponibles: string[] = [
    'Perro', 'Gato', 'Loro', 'Pez', 'Conejo', 'Hamster', 'Tortuga', 'Otro'
  ];

  private contadorId: number = 5;

  // ── Modelo del formulario ────────────────────────────────────────────
  mascotaForm: Mascota = { id: 0, nombre: '', especie: '', edad: 0 };
  private idEditando: number | null = null;

  // ── Computed: lista filtrada ─────────────────────────────────────────
  get mascotasFiltradas(): Mascota[] {
    if (!this.busqueda.trim()) return this.mascotas;
    const q = this.busqueda.toLowerCase();
    return this.mascotas.filter(m =>
      m.nombre.toLowerCase().includes(q) ||
      m.especie.toLowerCase().includes(q)
    );
  }

  // ── Abrir / cerrar formulario ────────────────────────────────────────
  abrirFormularioNuevo(): void {
    this.modoEdicion = false;
    this.mascotaForm = { id: 0, nombre: '', especie: '', edad: 0 };
    this.mostrarFormulario = true;
  }

  cancelar(): void {
    this.mostrarFormulario = false;
    this.idEditando = null;
  }

  // ── CREAR ────────────────────────────────────────────────────────────
  guardar(): void {
    if (!this.mascotaForm.nombre.trim() || !this.mascotaForm.especie || this.mascotaForm.edad <= 0) {
      return; // validación básica
    }

    if (this.modoEdicion && this.idEditando !== null) {
      // EDITAR
      const idx = this.mascotas.findIndex(m => m.id === this.idEditando);
      if (idx !== -1) {
        this.mascotas[idx] = { ...this.mascotaForm, id: this.idEditando };
      }
      this.mostrarMensaje('✅ Mascota actualizada correctamente');
    } else {
      // CREAR
      const nueva: Mascota = { ...this.mascotaForm, id: this.contadorId++ };
      this.mascotas = [...this.mascotas, nueva];
      this.mostrarMensaje(' Mascota registrada correctamente');
    }

    this.cancelar();
  }

  // ── EDITAR ───────────────────────────────────────────────────────────
  editar(mascota: Mascota): void {
    this.modoEdicion = true;
    this.idEditando = mascota.id;
    this.mascotaForm = { ...mascota };
    this.mostrarFormulario = true;
  }

  // ── ELIMINAR ─────────────────────────────────────────────────────────
  eliminar(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta mascota?')) {
      this.mascotas = this.mascotas.filter(m => m.id !== id);
      this.mostrarMensaje(' Mascota eliminada');
    }
  }

  // ── Helpers ──────────────────────────────────────────────────────────
  private mostrarMensaje(msg: string): void {
    this.mensajeExito = msg;
    setTimeout(() => (this.mensajeExito = ''), 3000);
  }

  getEmojiEspecie(especie: string): string {
    const map: { [key: string]: string } = {
      'Perro': '🐶', 'Gato': '🐱', 'Loro': '🦜',
      'Pez': '🐟', 'Conejo': '🐰', 'Hamster': '🐹',
      'Tortuga': '🐢', 'Otro': '🐾'
    };
    return map[especie] ?? '🐾';
  }
}
