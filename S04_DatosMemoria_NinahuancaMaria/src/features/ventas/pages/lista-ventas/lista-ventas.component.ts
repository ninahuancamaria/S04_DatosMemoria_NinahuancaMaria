import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Venta } from '../../../../shared/models/venta.model';
import { VentasService } from '../../services/ventas.service';
import { formatCurrency, formatDate } from '../../../../shared/helpers/format.helper';

type SortField = 'fecha' | 'total' | 'cantidadProductos';
type SortDir   = 'asc' | 'desc';

@Component({
  selector: 'app-lista-ventas',
  templateUrl: './lista-ventas.component.html',
  styleUrls: ['./lista-ventas.component.css'],
})
export class ListaVentasComponent implements OnInit {
  ventas: Venta[] = [];
  ventasFiltradas: Venta[] = [];

  busqueda    = '';
  filtroEstado = '';
  sortField: SortField = 'fecha';
  sortDir: SortDir     = 'desc';
  cargando    = false;

  ventaDetalle: Venta | null = null;

  constructor(private ventasService: VentasService, private router: Router) {}

  ngOnInit(): void {
    this.cargarVentas();
  }

  cargarVentas(): void {
    this.cargando = true;
    this.ventasService.getVentas().subscribe({
      next: (data) => {
        this.ventas = data;
        this.aplicarFiltros();
        this.cargando = false;
      },
    });
  }

  aplicarFiltros(): void {
    let resultado = [...this.ventas];

    if (this.busqueda.trim()) {
      const q = this.busqueda.toLowerCase();
      resultado = resultado.filter(
        v =>
          v.cliente.nombre.toLowerCase().includes(q) ||
          v.id.toString().includes(q) ||
          v.cliente.email.toLowerCase().includes(q)
      );
    }

    if (this.filtroEstado) {
      resultado = resultado.filter(v => v.estado === this.filtroEstado);
    }

    resultado.sort((a, b) => {
      let va: number | Date, vb: number | Date;
      if (this.sortField === 'fecha') {
        va = new Date(a.fecha); vb = new Date(b.fecha);
      } else {
        va = a[this.sortField]; vb = b[this.sortField];
      }
      return this.sortDir === 'asc'
        ? (va < vb ? -1 : va > vb ? 1 : 0)
        : (va > vb ? -1 : va < vb ? 1 : 0);
    });

    this.ventasFiltradas = resultado;
  }

  toggleSort(field: SortField): void {
    if (this.sortField === field) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDir = 'desc';
    }
    this.aplicarFiltros();
  }

  sortIcon(field: SortField): string {
    if (this.sortField !== field) return '↕';
    return this.sortDir === 'asc' ? '↑' : '↓';
  }

  nuevaVenta(): void {
    this.router.navigate(['/ventas/nuevo']);
  }

  verDetalle(venta: Venta): void {
    this.ventaDetalle = venta;
  }

  cerrarDetalle(): void {
    this.ventaDetalle = null;
  }

  get totalVentas(): number {
    return this.ventas.reduce((s, v) => s + v.total, 0);
  }

  get ventasHoy(): number {
    const hoy = new Date().toDateString();
    return this.ventas.filter(v => new Date(v.fecha).toDateString() === hoy).length;
  }

  formatCurrency = formatCurrency;
  formatDate     = formatDate;
}
