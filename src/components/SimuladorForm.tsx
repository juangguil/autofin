import { AnimatePresence, motion } from 'framer-motion';
import { Calculator, Clock, DollarSign, Filter } from 'lucide-react';
import { PLAZOS } from '../data/catalogo';
import { formatCOP, parseCOP } from '../utils/financiero';

interface SimuladorFormProps {
    darkMode: boolean;
    salario: number;
    ahorro: number;
    valorVehiculo: number;
    plazo: number;
    deudas: number;
    mostrarDeudas: boolean;
    montoAFinanciar: number;
    onSalarioChange: (val: number) => void;
    onAhorroChange: (val: number) => void;
    onValorVehiculoChange: (val: number) => void;
    onPlazoChange: (val: number) => void;
    onDeudasChange: (val: number) => void;
    onToggleDeudas: () => void;
}

export function SimuladorForm({
    darkMode,
    salario,
    ahorro,
    valorVehiculo,
    plazo,
    deudas,
    mostrarDeudas,
    montoAFinanciar,
    onSalarioChange,
    onAhorroChange,
    onValorVehiculoChange,
    onPlazoChange,
    onDeudasChange,
    onToggleDeudas,
}: SimuladorFormProps) {
    return (
        <div
            className={`lg:col-span-2 space-y-8 border p-8 rounded-[2.5rem] shadow-xl transition-colors ${darkMode
                    ? 'bg-slate-900/40 border-white/10'
                    : 'bg-white border-slate-200'
                }`}
        >
            {/* Valor del Vehículo */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <label
                        className={`text-xs font-black uppercase tracking-widest flex items-center gap-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'
                            }`}
                    >
                        <Filter size={14} />
                        Valor del vehiculo
                    </label>
                    <span
                        className={`text-xl font-black font-mono ${darkMode ? 'text-white' : 'text-slate-900'
                            }`}
                    >
                        $ {formatCOP(valorVehiculo)}
                    </span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="250000000"
                    step="5000000"
                    value={valorVehiculo}
                    onChange={(e) => onValorVehiculoChange(Number(e.target.value))}
                    className="w-full h-2 bg-cyan-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Cuota Inicial */}
                <div className="space-y-4">
                    <label
                        className={`text-xs font-black uppercase flex items-center gap-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'
                            }`}
                    >
                        <DollarSign size={14} /> Tu Cuota Inicial
                    </label>
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500 font-mono font-bold">
                            $
                        </span>
                        <input
                            type="text"
                            value={ahorro === 0 ? '' : formatCOP(ahorro)}
                            onChange={(e) => onAhorroChange(parseCOP(e.target.value))}
                            className={`w-full border p-4 pl-8 rounded-2xl outline-none font-mono text-lg transition-all ${darkMode
                                    ? 'bg-slate-800/50 border-white/10 text-cyan-400 focus:ring-2 focus:ring-cyan-500'
                                    : 'bg-slate-50 border-slate-200 text-cyan-600 focus:ring-2 focus:ring-cyan-400'
                                }`}
                            placeholder="0"
                        />
                    </div>

                    {/* Monto a financiar */}
                    <div
                        className={`mt-4 p-4 rounded-2xl border border-dashed transition-all flex justify-between items-center ${darkMode
                                ? 'bg-cyan-500/5 border-cyan-500/20'
                                : 'bg-cyan-50 border-cyan-200'
                            }`}
                    >
                        <span
                            className={`text-[10px] font-black uppercase tracking-tighter ${darkMode ? 'text-cyan-400/70' : 'text-cyan-700/70'
                                }`}
                        >
                            Monto a financiar:
                        </span>
                        <span
                            className={`font-mono font-bold ${darkMode ? 'text-cyan-300' : 'text-cyan-700'
                                }`}
                        >
                            $ {formatCOP(montoAFinanciar)}
                        </span>
                    </div>
                </div>

                {/* Ingresos Mensuales */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <label
                            className={`text-xs font-black uppercase flex items-center gap-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'
                                }`}
                        >
                            <Calculator size={14} /> Tus Ingresos Mensuales
                        </label>
                        <button
                            onClick={onToggleDeudas}
                            className={`text-[10px] font-bold px-2 py-1 rounded-md transition-all ${darkMode
                                    ? 'bg-slate-800 text-cyan-500 hover:bg-slate-700'
                                    : 'bg-slate-100 text-cyan-600 hover:bg-slate-200'
                                }`}
                        >
                            {mostrarDeudas ? '- Quitar deudas' : '+ Incluir deudas'}
                        </button>
                    </div>

                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500 font-mono font-bold">
                            $
                        </span>
                        <input
                            type="text"
                            value={salario === 0 ? '' : formatCOP(salario)}
                            onChange={(e) => onSalarioChange(parseCOP(e.target.value))}
                            className={`w-full border p-4 pl-8 rounded-2xl outline-none font-mono text-lg transition-all ${darkMode
                                    ? 'bg-slate-800/50 border-white/10 text-cyan-400 focus:ring-2 focus:ring-cyan-500'
                                    : 'bg-slate-50 border-slate-200 text-cyan-600 focus:ring-2 focus:ring-cyan-400'
                                }`}
                            placeholder="0"
                        />
                    </div>

                    {/* Campo Dinámico de Deudas */}
                    <AnimatePresence>
                        {mostrarDeudas && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                            >
                                <div
                                    className={`p-4 rounded-2xl border-2 border-dashed ${darkMode
                                            ? 'bg-red-500/5 border-red-500/20'
                                            : 'bg-red-50 border-red-200'
                                        }`}
                                >
                                    <label
                                        className={`text-[10px] font-black uppercase mb-2 block ${darkMode ? 'text-red-400' : 'text-red-600'
                                            }`}
                                    >
                                        Pagos mensuales de otras deudas (Bancos, Tarjetas):
                                    </label>
                                    <div className="relative">
                                        <span
                                            className={`absolute left-4 top-1/2 -translate-y-1/2 font-mono font-bold ${darkMode ? 'text-red-400' : 'text-red-500'
                                                }`}
                                        >
                                            $
                                        </span>
                                        <input
                                            type="text"
                                            value={deudas === 0 ? '' : formatCOP(deudas)}
                                            onChange={(e) => onDeudasChange(parseCOP(e.target.value))}
                                            className={`w-full bg-transparent border-b-2 p-2 pl-8 outline-none font-mono font-bold transition-all ${darkMode
                                                    ? 'border-red-500/30 text-red-400 focus:border-red-500'
                                                    : 'border-red-200 text-red-600 focus:border-red-500'
                                                }`}
                                            placeholder="0"
                                        />
                                    </div>
                                    <p
                                        className={`text-[9px] mt-2 italic ${darkMode ? 'text-slate-500' : 'text-slate-400'
                                            }`}
                                    >
                                        * Esto nos permite darte un resultado de aprobación mucho más
                                        real.
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {!mostrarDeudas && (
                        <p
                            className={`text-[9px] uppercase font-bold tracking-tight px-2 ${darkMode ? 'text-slate-600' : 'text-slate-400'
                                }`}
                        >
                            * Usamos esto para medir tu capacidad de pago
                        </p>
                    )}
                </div>
            </div>

            {/* Plazo */}
            <div
                className={`space-y-4 pt-4 border-t ${darkMode ? 'border-white/5' : 'border-slate-100'
                    }`}
            >
                <label
                    className={`text-xs font-black uppercase flex items-center gap-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'
                        }`}
                >
                    <Clock size={14} /> Plazo de Financiación: {plazo} meses
                </label>
                <div className="flex justify-between gap-2 overflow-x-auto pb-2">
                    {PLAZOS.map((m) => (
                        <button
                            key={m}
                            onClick={() => onPlazoChange(m)}
                            className={`min-w-[60px] flex-1 py-3 rounded-xl font-bold text-xs transition-all ${plazo === m
                                    ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                                    : darkMode
                                        ? 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                }`}
                        >
                            {m}m
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}