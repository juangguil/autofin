export interface Vehiculo {
    id: number;
    nombre: string;
    precio: number;
    tipo: TipoVehiculo;
    img: string;
}

export type TipoVehiculo = 'Vehiculo' | 'Camioneta' | 'Camion' | 'Electrico';
export type FiltroTipo = 'Todos' | TipoVehiculo;

export interface EstadoTarjeta {
    label: 'APROBADO' | 'PRE-APROBADO' | 'REVISAR';
    color: string;
    text: string;
    bg: string;
    border: string;
}

export interface SimuladorState {
    salario: number;
    ahorro: number;
    valorVehiculo: number;
    plazo: number;
    deudas: number;
    mostrarDeudas: boolean;
    darkMode: boolean;
    tipoSeleccionado: FiltroTipo;
}