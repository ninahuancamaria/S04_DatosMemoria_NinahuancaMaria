import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { Cliente } from '../../../shared/models/cliente.model';
import { Producto } from '../../../shared/models/producto.model';
import { Venta } from '../../../shared/models/venta.model';

@Injectable({ providedIn: 'root' })
export class VentasService {
  constructor(private api: ApiService) {}

  getClientes(): Observable<Cliente[]> {
    return this.api.getClientes();
  }

  getProductos(): Observable<Producto[]> {
    return this.api.getProductos();
  }

  getVentas(): Observable<Venta[]> {
    return this.api.getVentas();
  }

  registrarVenta(venta: Omit<Venta, 'id'>): Observable<Venta> {
    return this.api.registrarVenta(venta);
  }

  getStockProducto(productoId: number): number {
    return this.api.getProductoStock(productoId);
  }
}
