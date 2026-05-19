import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Cliente } from '../../../../shared/models/cliente.model';
import { Producto } from '../../../../shared/models/producto.model';
import { DetalleVentaForm } from '../../../../shared/models/venta.model';
import { VentasService } from '../../services/ventas.service';

@Component({
  selector: 'app-registro-venta',
  templateUrl: './registro-venta.component.html',
  styleUrls: ['./registro-venta.component.css'],
})
export class RegistroVentaComponent implements OnInit {
  clientes: Cliente[] = [];
  productos: Producto[] = [];

  clienteIdSeleccionado: number | null = null;
  detalles: DetalleVentaForm[] = [];

  cargando = false;
  enviando = false;
  errorGlobal = '';
  exitoso = false;

  constructor(private ventasService: VentasService, private router: Router) {}

  ngOnInit(): void {
    this.cargando = true;
    this.ventasService.getClientes().subscribe({
      next: (data) => { this.clientes = data; },
    });
    this.ventasService.getProductos().subscribe({
      next: (data) => { this.productos = data; this.cargando = false; },
    });
    this.agregarDetalle();
  }

  agregarDetalle(): void {
    this.detalles.push({ productoId: null, cantidad: 1, error: '' });
  }

  eliminarDetalle(index: number): void {
    this.detalles.splice(index, 1);
  }

  onProductoChange(index: number): void {
    const detalle = this.detalles[index];
    if (!detalle.productoId) return;

    const producto = this.productos.find(p => p.id === Number(detalle.productoId));
    if (producto) {
      detalle.precioUnitario = producto.precio;
      detalle.stockDisponible = producto.stock;
      detalle.cantidad = 1;
      detalle.error = '';
      this.recalcularSubtotal(index);
    }
  }

  onCantidadChange(index: number): void {
    this.validarCantidad(index);
    this.recalcularSubtotal(index);
  }

  private validarCantidad(index: number): void {
    const detalle = this.detalles[index];
    detalle.error = '';

    if (detalle.cantidad <= 0) {
      detalle.error = 'La cantidad debe ser mayor a 0.';
      return;
    }
    if (detalle.stockDisponible !== undefined && detalle.cantidad > detalle.stockDisponible) {
      detalle.error = `Stock insuficiente. Máximo disponible: ${detalle.stockDisponible}.`;
    }
  }

  private recalcularSubtotal(index: number): void {
    const detalle = this.detalles[index];
    if (detalle.precioUnitario && detalle.cantidad > 0) {
      detalle.subtotal = +(detalle.precioUnitario * detalle.cantidad).toFixed(2);
    } else {
      detalle.subtotal = 0;
    }
  }

  get totalGeneral(): number {
    return +this.detalles
      .reduce((sum, d) => sum + (d.subtotal ?? 0), 0)
      .toFixed(2);
  }

  get cantidadTotalProductos(): number {
    return this.detalles.reduce((sum, d) => sum + (d.cantidad ?? 0), 0);
  }

  productoYaSeleccionado(productoId: number | null, indexActual: number): boolean {
    if (!productoId) return false;
    return this.detalles.some(
      (d, i) => i !== indexActual && Number(d.productoId) === Number(productoId)
    );
  }

  esFormularioValido(): boolean {
    if (!this.clienteIdSeleccionado) return false;
    if (this.detalles.length === 0) return false;
    return this.detalles.every(
      d =>
        d.productoId !== null &&
        d.cantidad > 0 &&
        !d.error &&
        !this.productoYaSeleccionado(d.productoId, this.detalles.indexOf(d))
    );
  }

  registrarVenta(): void {
    if (!this.esFormularioValido()) {
      this.errorGlobal = 'Completa todos los campos correctamente antes de registrar.';
      return;
    }

    const cliente = this.clientes.find(c => c.id === Number(this.clienteIdSeleccionado))!;
    const detallesFinales = this.detalles.map(d => {
      const producto = this.productos.find(p => p.id === Number(d.productoId))!;
      return {
        productoId: producto.id,
        producto,
        cantidad: d.cantidad,
        precioUnitario: producto.precio,
        subtotal: +(producto.precio * d.cantidad).toFixed(2),
      };
    });

    const venta = {
      clienteId: cliente.id,
      cliente,
      fecha: new Date(),
      detalles: detallesFinales,
      total: this.totalGeneral,
      cantidadProductos: this.cantidadTotalProductos,
      estado: 'completada' as const,
    };

    this.enviando = true;
    this.errorGlobal = '';

    this.ventasService.registrarVenta(venta).subscribe({
      next: () => {
        this.enviando = false;
        this.exitoso = true;
        setTimeout(() => this.router.navigate(['/ventas']), 2000);
      },
      error: (err: Error) => {
        this.enviando = false;
        this.errorGlobal = err.message;
      },
    });
  }

  cancelar(): void {
    this.router.navigate(['/ventas']);
  }

  getNombreProducto(productoId: number | null): string {
    if (!productoId) return '—';
    return this.productos.find(p => p.id === Number(productoId))?.nombre ?? '—';
  }
}
