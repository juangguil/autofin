// ── Tipos ─────────────────────────────────────────────────────────────────────
export type TipoVehiculo = 'Vehiculo' | 'Camioneta' | 'Camion' | 'Electrico';
export type FiltroTipo = 'Todos' | TipoVehiculo;

export interface Vehiculo {
    id: number;
    nombre: string;
    precio: number;
    tipo: TipoVehiculo;
    img: string;
}

export interface EstadoTarjeta {
    label: 'APROBADO' | 'PRE-APROBADO' | 'REVISAR';
    color: string;
    text: string;
    bg: string;
    border: string;
}

// ── Datos ─────────────────────────────────────────────────────────────────────
export const CATALOGO: Vehiculo[] = [
    { id: 1, nombre: 'Renault Kwid', precio: 45000000, tipo: 'Vehiculo', img: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=500&q=80' },
    { id: 2, nombre: 'Chevrolet Onyx', precio: 68000000, tipo: 'Vehiculo', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80' },
    { id: 3, nombre: 'Mazda CX-30', precio: 108000000, tipo: 'Camioneta', img: 'https://images.unsplash.com/photo-1517524008436-bbdb53ac50d2?w=500&q=80' },
    { id: 4, nombre: 'Foton BJ', precio: 115000000, tipo: 'Camion', img: 'https://images.unsplash.com/photo-1586191582151-f73872dfd183?w=500&q=80' },
    { id: 5, nombre: 'BYD Dolphin', precio: 155000000, tipo: 'Electrico', img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&q=80' },
    { id: 6, nombre: 'Toyota Hilux', precio: 190000000, tipo: 'Camioneta', img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=500&q=80' },
    { id: 7, nombre: 'Zhidou D2S', precio: 60000000, tipo: 'Electrico', img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=500&q=80' },
];

export const PLAZOS = [12, 24, 36, 48, 60, 72, 84] as const;
export const TIPOS_FILTRO = ['Todos', 'Vehiculo', 'Camioneta', 'Electrico', 'Camion'] as const;