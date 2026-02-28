import { motion } from 'framer-motion';
import { Vehiculo, EstadoTarjeta } from '../data/catalogo';
import { formatCOP, calcularCuotaMensual } from '../utils/financiero';

interface TarjetaVehiculoProps {
    auto: Vehiculo;
    darkMode: boolean;
    ahorro: number;
    plazo: number;
    salario: number;
    deudas: number;
    onConsultar: (auto: Vehiculo, cuota: number) => void;
}

function evaluarEstadoTarjeta(cuota: number, salario: number, deudas: number): EstadoTarjeta {
    const capacidad = salario * 0.4 - deudas;

    if (cuota <= 0 || salario <= 0) {
        return { label: 'REVISAR', color: 'bg-slate-500', text: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/30' };
    }
    if (cuota <= capacidad * 0.875) {
        return { label: 'APROBADO', color: 'bg-green-500', text: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/30' };
    }
    if (cuota <= capacidad) {
        return { label: 'PRE-APROBADO', color: 'bg-orange-500', text: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/30' };
    }
    return { label: 'REVISAR', color: 'bg-red-500', text: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' };
}

export function TarjetaVehiculo({ auto, darkMode, ahorro, plazo, salario, deudas, onConsultar }: TarjetaVehiculoProps) {
    const montoFinanciar = Math.max(auto.precio - ahorro, 0);
    const cuotaAuto = calcularCuotaMensual(montoFinanciar, plazo);
    const status = evaluarEstadoTarjeta(cuotaAuto, salario, deudas);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`border-2 ${status.border} rounded-[2.5rem] overflow-hidden group transition-all duration-500 ${darkMode ? 'bg-slate-900/40 hover:shadow-cyan-500/10' : 'bg-white hover:shadow-xl shadow-sm'
                }`}
        >
            <div className="relative h-48 overflow-hidden">
                <img src={auto.img} alt={auto.nombre} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className={`absolute top-4 right-4 ${status.color} text-black text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg`}>
                    {status.label}
                </div>
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold text-cyan-400 border border-cyan-500/30">
                    {auto.tipo}
                </div>
            </div>

            <div className="p-8 space-y-5">
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold">{auto.nombre}</h3>
                    <span className={`text-sm font-mono font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        $ {formatCOP(auto.precio)}
                    </span>
                </div>

                <div className={`p-5 rounded-2xl ${status.bg} border border-white/5 flex justify-between items-center`}>
                    <span className="text-[10px] font-black text-slate-500 uppercase">Cuota Mensual</span>
                    <span className={`text-xl font-black font-mono ${status.text}`}>${formatCOP(cuotaAuto)}</span>
                </div>

                <button
                    onClick={() => onConsultar(auto, cuotaAuto)}
                    className={`w-full py-4 text-xs font-black rounded-2xl transition-all uppercase tracking-widest shadow-lg ${darkMode
                            ? 'bg-slate-800 text-white hover:bg-cyan-500 hover:text-black'
                            : 'bg-slate-100 text-slate-900 hover:bg-cyan-500 hover:text-white'
                        }`}
                >
                    Consultar
                </button>
            </div>
        </motion.div>
    );
}