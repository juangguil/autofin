import { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Vehiculo, FiltroTipo, CATALOGO, TIPOS_FILTRO } from '../data/catalogo';
import { TarjetaVehiculo } from './TarjetaVehiculo';
import { WHATSAPP_NUMERO, construirMensajeWhatsApp } from '../utils/financiero';

interface CatalogoVehiculosProps {
    darkMode: boolean;
    ahorro: number;
    plazo: number;
    salario: number;
    deudas: number;
    valorVehiculo: number;
    tipoSeleccionado: FiltroTipo;
    onTipoChange: (tipo: FiltroTipo) => void;
}

export function CatalogoVehiculos({ darkMode, ahorro, plazo, salario, deudas, valorVehiculo, tipoSeleccionado, onTipoChange }: CatalogoVehiculosProps) {
    const catalogoFiltrado = useMemo(() => {
        return CATALOGO.filter((auto) => {
            const cumpleTipo = tipoSeleccionado === 'Todos' || auto.tipo === tipoSeleccionado;
            if (valorVehiculo === 0) return cumpleTipo;
            const margenMin = valorVehiculo * 0.4;
            const margenMax = valorVehiculo * 1.6;
            return cumpleTipo && auto.precio >= margenMin && auto.precio <= margenMax;
        });
    }, [tipoSeleccionado, valorVehiculo]);

    const handleConsultar = (auto: Vehiculo, cuota: number) => {
        const mensaje = construirMensajeWhatsApp({ nombre: auto.nombre, tipo: auto.tipo, precio: auto.precio, ahorro, plazo, cuota });
        window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${mensaje}`, '_blank');
    };

    return (
        <section className="max-w-6xl mx-auto px-6">
            <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-t pt-12 ${darkMode ? 'border-white/5' : 'border-slate-200'}`}>
                <h2 className="text-2xl font-black uppercase tracking-tight">Opciones para ti</h2>
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {TIPOS_FILTRO.map((tipo) => (
                        <button
                            key={tipo}
                            onClick={() => onTipoChange(tipo as FiltroTipo)}
                            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${tipoSeleccionado === tipo
                                ? 'bg-cyan-500 border-cyan-500 text-black shadow-lg'
                                : darkMode
                                    ? 'bg-slate-900 border-white/10 text-slate-400'
                                    : 'bg-white border-slate-200 text-slate-500 hover:border-cyan-400'
                                }`}
                        >
                            {tipo}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {catalogoFiltrado.length > 0 ? (
                        catalogoFiltrado.map((auto) => (
                            <TarjetaVehiculo key={auto.id} auto={auto} darkMode={darkMode} ahorro={ahorro} plazo={plazo} salario={salario} deudas={deudas} onConsultar={handleConsultar} />
                        ))
                    ) : (
                        <div className={`col-span-full py-20 text-center rounded-[3rem] border-2 border-dashed ${darkMode ? 'bg-slate-900/20 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                            <p className="text-slate-400 italic">No hay resultados para este filtro.</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}