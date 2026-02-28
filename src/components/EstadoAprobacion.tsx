import { AlertCircle, CheckCircle2, Smartphone, TrendingUp } from 'lucide-react';
import { formatCOP } from '../utils/financiero';

type Aptitud = 'sin_datos' | 'apto' | 'no_apto';

interface EstadoAprobacionProps {
    darkMode: boolean;
    cuotaEstimada: number;
    aptitud: Aptitud;
    onAgendarCita: () => void;
}

const MENSAJES: Record<Aptitud, { label: string; icon: typeof CheckCircle2; colorClass: string; bgClass: string }> = {
    sin_datos: {
        label: 'Ingresa tus datos para ver el resultado',
        icon: AlertCircle,
        colorClass: 'text-slate-400',
        bgClass: 'bg-slate-500/10',
    },
    apto: {
        label: 'Perfil apto para este crédito',
        icon: CheckCircle2,
        colorClass: 'text-green-500',
        bgClass: 'bg-green-500/10',
    },
    no_apto: {
        label: 'Supera tu capacidad de endeudamiento',
        icon: AlertCircle,
        colorClass: 'text-red-500',
        bgClass: 'bg-red-500/10',
    },
};

export function EstadoAprobacion({
    darkMode,
    cuotaEstimada,
    aptitud,
    onAgendarCita,
}: EstadoAprobacionProps) {
    const { label, icon: Icon, colorClass, bgClass } = MENSAJES[aptitud];
    const esApto = aptitud === 'apto';

    return (
        <div className="lg:col-span-1">
            <div
                className={`border p-8 rounded-[2.5rem] sticky top-24 shadow-2xl transition-all ${darkMode
                        ? 'bg-gradient-to-b from-slate-800 to-slate-900 border-white/10'
                        : 'bg-white border-slate-200'
                    }`}
            >
                <h3
                    className={`text-center text-xs font-black uppercase tracking-[0.2em] mb-8 ${darkMode ? 'text-slate-400' : 'text-slate-400'
                        }`}
                >
                    Estado de Aprobación
                </h3>

                {/* Badge tasa */}
                <div
                    className={`px-4 py-2 hidden sm:flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}
                >
                    <TrendingUp size={16} className="text-green-500" />
                    <span className="text-[10px] font-black">TASA 1.3% NM</span>
                </div>

                <div className="space-y-6">
                    {/* Cuota estimada */}
                    <div
                        className={`py-8 border-y text-center rounded-3xl ${darkMode
                                ? 'border-white/5 bg-black/20'
                                : 'border-slate-100 bg-slate-50'
                            }`}
                    >
                        <span className="text-slate-500 text-[10px] font-black uppercase block mb-2">
                            Cuota Mensual Estimada
                        </span>
                        <span
                            className={`text-4xl font-black font-mono transition-colors ${aptitud === 'sin_datos'
                                    ? darkMode ? 'text-slate-600' : 'text-slate-300'
                                    : esApto
                                        ? darkMode ? 'text-cyan-400' : 'text-cyan-600'
                                        : 'text-red-500'
                                }`}
                        >
                            ${formatCOP(cuotaEstimada)}
                        </span>
                    </div>

                    {/* Indicador de estado */}
                    <div
                        className={`p-4 rounded-2xl flex items-center gap-3 ${bgClass} ${colorClass}`}
                    >
                        <Icon size={20} />
                        <p className="text-[10px] font-black leading-tight uppercase">
                            {label}
                        </p>
                    </div>

                    {/* Botón CTA */}
                    <button
                        disabled={!esApto}
                        onClick={onAgendarCita}
                        className={`w-full py-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all ${esApto
                                ? darkMode
                                    ? 'bg-white text-black hover:bg-cyan-500'
                                    : 'bg-slate-900 text-white hover:bg-cyan-600'
                                : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                            }`}
                    >
                        <Smartphone size={20} /> AGENDAR CITA
                    </button>
                </div>
            </div>
        </div>
    );
}