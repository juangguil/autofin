export const TASA_MENSUAL = 0.013; // 1.3% fijo nominal mensual
export const WHATSAPP_NUMERO = "573233061124";

/**
 * Calcula la cuota mensual fija usando el sistema francés (amortización constante).
 * Retorna 0 si el monto es <= 0.
 */
export function calcularCuotaMensual(montoFinanciar: number, meses: number): number {
    if (montoFinanciar <= 0 || meses <= 0) return 0;
    const numerador = montoFinanciar * TASA_MENSUAL;
    const denominador = 1 - Math.pow(1 + TASA_MENSUAL, -meses);
    return Math.round(numerador / denominador);
}

/**
 * Calcula la capacidad de endeudamiento neta (40% del salario menos deudas vigentes).
 */
export function calcularCapacidadEndeudamiento(salario: number, deudas: number): number {
    return salario * 0.4 - deudas;
}

/**
 * Determina si el perfil es apto para el crédito.
 * Requiere que haya datos ingresados (salario > 0 y cuota > 0).
 */
export function evaluarAptitud(cuota: number, capacidad: number, salario: number): 'sin_datos' | 'apto' | 'no_apto' {
    if (salario <= 0 || cuota <= 0) return 'sin_datos';
    return cuota <= capacidad ? 'apto' : 'no_apto';
}

/**
 * Formatea un número como moneda colombiana (COP) sin símbolo.
 */
export function formatCOP(val: number): string {
    return new Intl.NumberFormat('es-CO').format(val);
}

/**
 * Limpia un string con formato y lo convierte a número.
 */
export function parseCOP(value: string): number {
    return Number(value.replace(/\D/g, ''));
}

/**
 * Construye el mensaje de WhatsApp para contactar al asesor.
 */
export function construirMensajeWhatsApp(params: {
    nombre: string;
    tipo: string;
    precio: number;
    ahorro: number;
    plazo: number;
    cuota: number;
}): string {
    const { nombre, tipo, precio, ahorro, plazo, cuota } = params;
    return (
        `*SOLICITUD DE CITA - AUTOFLOW*%0A%0A` +
        `*Vehículo:* ${nombre}%0A` +
        `*Categoría:* ${tipo}%0A` +
        `*Precio:* $${formatCOP(precio)}%0A` +
        `*Cuota Inicial:* $${formatCOP(ahorro)}%0A` +
        `*Plazo:* ${plazo} meses%0A` +
        `*Tasa:* 1.3% NM%0A` +
        `*Cuota Estimada:* $${formatCOP(cuota)}%0A%0A` +
        `¿Podemos agendar una cita para el estudio oficial?`
    );
}