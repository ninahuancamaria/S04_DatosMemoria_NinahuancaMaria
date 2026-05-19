import { Cliente } from './cliente.model';
import { Producto } from './producto.model';

export interface DetalleVenta {
  productoId: number;
  producto: Producto;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Venta {
  id: number;
  clienteId: number;
  cliente: Cliente;
  fecha: Date;
  detalles: DetalleVenta[];
  total: number;
  cantidadProductos: number;
  estado?: 'pendiente' | 'completada' | 'cancelada';
}

export interface VentaForm {
  clienteId: number | null;
  detalles: DetalleVentaForm[];
}

export interface DetalleVentaForm {
  productoId: number | null;
  cantidad: number;
  precioUnitario?: number;
  subtotal?: number;
  stockDisponible?: number;
  error?: string;
}
