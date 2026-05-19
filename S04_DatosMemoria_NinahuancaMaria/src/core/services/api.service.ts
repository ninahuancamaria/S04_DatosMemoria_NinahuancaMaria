import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Cliente } from '../../shared/models/cliente.model';
import { Producto } from '../../shared/models/producto.model';
import { Venta } from '../../shared/models/venta.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private clientes: Cliente[] = [
    { id: 1, nombre: 'Carlos Mendoza', email: 'carlos@mail.com', telefono: '987654321', direccion: 'Av. Lima 123' },
    { id: 2, nombre: 'Lucía Torres',   email: 'lucia@mail.com',  telefono: '912345678', direccion: 'Jr. Cusco 456' },
    { id: 3, nombre: 'Andrés Quispe',  email: 'andres@mail.com', telefono: '945678901', direccion: 'Calle Arequipa 789' },
    { id: 4, nombre: 'Mariana Flores', email: 'mariana@mail.com', telefono: '934567890', direccion: 'Av. Brasil 321' },
  ];

  private productos: Producto[] = [
    { id: 1, nombre: 'Laptop ProX 15"',     precio: 2499.90, stock: 10, categoria: 'Electrónica' },
    { id: 2, nombre: 'Mouse Inalámbrico',   precio:   89.90, stock: 50, categoria: 'Accesorios'  },
    { id: 3, nombre: 'Teclado Mecánico',    precio:  299.90, stock: 25, categoria: 'Accesorios'  },
    { id: 4, nombre: 'Monitor 27" 4K',      precio: 1199.90, stock:  8, categoria: 'Electrónica' },
    { id: 5, nombre: 'Auriculares BT Pro',  precio:  349.90, stock: 30, categoria: 'Audio'       },
    { id: 6, nombre: 'Webcam HD 1080p',     precio:  179.90, stock: 20, categoria: 'Accesorios'  },
    { id: 7, nombre: 'SSD 1TB NVMe',        precio:  399.90, stock: 15, categoria: 'Almacenamiento' },
    { id: 8, nombre: 'Hub USB-C 7 puertos', precio:  149.90, stock: 40, categoria: 'Accesorios'  },
  ];

  private ventas: Venta[] = [];
  private nextVentaId = 1;

  getClientes(): Observable<Cliente[]> {
    return of([...this.clientes]).pipe(delay(300));
  }

  getProductos(): Observable<Producto[]> {
    return of([...this.productos]).pipe(delay(300));
  }

  getProductoById(id: number): Observable<Producto | undefined> {
    return of(this.productos.find(p => p.id === id));
  }

  getVentas(): Observable<Venta[]> {
    const sorted = [...this.ventas].sort(
      (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
    return of(sorted).pipe(delay(300));
  }

  registrarVenta(venta: Omit<Venta, 'id'>): Observable<Venta> {
    // Validate stock
    for (const detalle of venta.detalles) {
      const producto = this.productos.find(p => p.id === detalle.productoId);
      if (!producto) {
        return throwError(() => new Error(`Producto #${detalle.productoId} no encontrado`));
      }
      if (producto.stock < detalle.cantidad) {
        return throwError(() => new Error(`Stock insuficiente para "${producto.nombre}". Disponible: ${producto.stock}`));
      }
    }

    // Deduct stock
    for (const detalle of venta.detalles) {
      const producto = this.productos.find(p => p.id === detalle.productoId)!;
      producto.stock -= detalle.cantidad;
    }

    const nuevaVenta: Venta = { ...venta, id: this.nextVentaId++ };
    this.ventas.push(nuevaVenta);
    return of(nuevaVenta).pipe(delay(500));
  }

  getProductoStock(id: number): number {
    return this.productos.find(p => p.id === id)?.stock ?? 0;
  }
}
