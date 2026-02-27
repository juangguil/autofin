import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Smartphone, Calculator, Clock, Percent, DollarSign, AlertCircle, CheckCircle2, Filter, TrendingUp, Sun, Moon } from 'lucide-react';

const TASA_MENSUAL = 0.013; // 1.3% fijo

const CATALOGO = [
  { id: 1, nombre: 'Renault Kwid', precio: 45000000, tipo: 'Vehiculo', img: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=500&q=80' },
  { id: 2, nombre: 'Chevrolet Onyx', precio: 68000000, tipo: 'Vehiculo', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80' },
  { id: 3, nombre: 'Mazda CX-30', precio: 108000000, tipo: 'Camioneta', img: 'https://images.unsplash.com/photo-1517524008436-bbdb53ac50d2?w=500&q=80' },
  { id: 4, nombre: 'Foton BJ', precio: 115000000, tipo: 'Camion', img: 'https://images.unsplash.com/photo-1586191582151-f73872dfd183?w=500&q=80' },
  { id: 5, nombre: 'BYD Dolphin', precio: 155000000, tipo: 'Electrico', img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&q=80' },
  { id: 6, nombre: 'Toyota Hilux', precio: 190000000, tipo: 'Camioneta', img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=500&q=80' },
  { id: 7, nombre: 'Zhidou D2S', precio: 60000000, tipo: 'Electrico', img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=500&q=80' },
];

function App() {
  const [salario, setSalario] = useState(0);
  const [ahorro, setAhorro] = useState(0);
  const [valorVehiculo, setValorVehiculo] = useState(0);
  const [plazo, setPlazo] = useState(12);
  const [tipoSeleccionado, setTipoSeleccionado] = useState('Todos');
  const [darkMode, setDarkMode] = useState(true); // Estado para alternar temas
  const [deudas, setDeudas] = useState(0);
  const [mostrarDeudas, setMostrarDeudas] = useState(false);


  const handleInputChange = (inputValue: string, setter: (val: number) => void) => {
    const numericValue = Number(inputValue.replace(/\D/g, ''));
    setter(numericValue);
  };

  const formatCOP = (val: number) => new Intl.NumberFormat('es-CO').format(val);

  const calcularCuotaDinamica = (montoFinanciar: number, meses: number) => {
    if (montoFinanciar <= 0) return 0;
    const numerador = montoFinanciar * TASA_MENSUAL;
    const denominador = 1 - Math.pow(1 + TASA_MENSUAL, -meses);
    return Math.round(numerador / denominador);
  };

  const montoAFinanciar = useMemo(() => Math.max(valorVehiculo - ahorro, 0), [valorVehiculo, ahorro]);
  const cuotaEstimada = useMemo(() => calcularCuotaDinamica(montoAFinanciar, plazo), [montoAFinanciar, plazo]);
  const capacidadEndeudamiento = (salario * 0.4) - deudas;
  const esAptoGlobal = cuotaEstimada <= capacidadEndeudamiento && cuotaEstimada > 0;

  const catalogoFiltrado = useMemo(() => {
    return CATALOGO.filter(auto => {
      const cumpleTipo = tipoSeleccionado === 'Todos' || auto.tipo === tipoSeleccionado;
      const margenMin = valorVehiculo * 0.4;
      const margenMax = valorVehiculo * 1.6;
      return cumpleTipo && auto.precio >= margenMin && auto.precio <= margenMax;
    });
  }, [tipoSeleccionado, valorVehiculo]);

  const contactarAsesor = (auto: any, cuota: number) => {
    const MI_TELEFONO = "573233061124";
    const texto = `*SOLICITUD DE CITA - AUTOFLOW*%0A%0A*Vehículo:* ${auto.nombre}%0A*Categoría:* ${auto.tipo}%0A*Precio:* $${formatCOP(auto.precio)}%0A*Cuota Inicial:* $${formatCOP(ahorro)}%0A*Plazo:* ${plazo} meses%0A*Tasa:* 1.3% NM%0A*Cuota Estimada:* $${formatCOP(cuota)}%0A%0A¿Podemos agendar una cita para el estudio oficial?`;
    window.open(`https://wa.me/${MI_TELEFONO}?text=${texto}`, '_blank');
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans pb-20 ${darkMode ? 'bg-[#020617] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>

      {/* Navbar con Switch de Tema */}
      <nav className={`border-b sticky top-0 z-50 transition-colors backdrop-blur-md ${darkMode ? 'border-white/5 bg-[#020617]/80' : 'border-slate-200 bg-white/80'}`}>
        <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500 p-2 rounded-xl shadow-lg">
              <Car className="text-black" size={24} />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">Auto<span className="text-cyan-500">Flow</span></span>
          </div>

          <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-full hidden sm:flex items-center gap-2 border ${darkMode ? 'bg-slate-900 border-white/10' : 'bg-slate-100 border-slate-200'}`}>
              <TrendingUp size={16} className="text-green-500" />
              <span className={`text-[10px] font-black uppercase tracking-widest ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Tasa 1.3% NM</span>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-3 rounded-xl border transition-all ${darkMode ? 'bg-slate-800 border-white/10 text-yellow-400' : 'bg-white border-slate-200 text-slate-600 shadow-sm'}`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <header className="max-w-6xl mx-auto pt-12 pb-20 px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">Simulador de <span className="text-cyan-500">Viabilidad</span></h1>
          <p className={darkMode ? 'text-slate-400' : 'text-slate-500 font-medium'}>Tu próximo vehículo con tasa fija preferencial.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* PANEL IZQUIERDO */}
          <div className={`lg:col-span-2 space-y-8 border p-8 rounded-[2.5rem] shadow-xl transition-colors ${darkMode ? 'bg-slate-900/40 border-white/10' : 'bg-white border-slate-200'}`}>

            {/* Valor del Vehículo */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className={`text-xs font-black uppercase tracking-widest flex items-center gap-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}><Filter size={14} />Valor del vehiculo</label>
                <span className={`text-xl font-black font-mono ${darkMode ? 'text-white' : 'text-slate-900'}`}>$ {formatCOP(valorVehiculo)}</span>
              </div>
              <input type="range" min="0" max="250000000" step="5000000" value={valorVehiculo} onChange={(e) => setValorVehiculo(Number(e.target.value))} className="w-full h-2 bg-cyan-200 rounded-lg appearance-none cursor-pointer accent-cyan-500" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Cuota Inicial */}
              <div className="space-y-4">
                <label className={`text-xs font-black uppercase flex items-center gap-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}><DollarSign size={14} /> Tu Cuota Inicial</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500 font-mono font-bold">$</span>
                  <input type="text" value={ahorro === 0 ? "" : formatCOP(ahorro)} onChange={(e) => handleInputChange(e.target.value, setAhorro)} className={`w-full border p-4 pl-8 rounded-2xl outline-none font-mono text-lg transition-all ${darkMode ? 'bg-slate-800/50 border-white/10 text-cyan-400 focus:ring-2 focus:ring-cyan-500' : 'bg-slate-50 border-slate-200 text-cyan-600 focus:ring-2 focus:ring-cyan-400'}`} placeholder="0" />
                </div>

                {/* MONTO A FINANCIAR (NUEVO CAMPO) */}
                <div className={`mt-4 p-4 rounded-2xl border border-dashed transition-all flex justify-between items-center ${darkMode ? 'bg-cyan-500/5 border-cyan-500/20' : 'bg-cyan-50 border-cyan-200'}`}>
                  <span className={`text-[10px] font-black uppercase tracking-tighter ${darkMode ? 'text-cyan-400/70' : 'text-cyan-700/70'}`}>Monto a financiar:</span>
                  <span className={`font-mono font-bold ${darkMode ? 'text-cyan-300' : 'text-cyan-700'}`}>$ {formatCOP(montoAFinanciar)}</span>
                </div>
              </div>

              {/* Ingresos Mensuales */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className={`text-xs font-black uppercase flex items-center gap-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    <Calculator size={14} /> Tus Ingresos Mensuales
                  </label>
                  {/* Botón para activar campo de deudas */}
                  <button
                    onClick={() => setMostrarDeudas(!mostrarDeudas)}
                    className={`text-[10px] font-bold px-2 py-1 rounded-md transition-all ${darkMode ? 'bg-slate-800 text-cyan-500 hover:bg-slate-700' : 'bg-slate-100 text-cyan-600 hover:bg-slate-200'}`}
                  >
                    {mostrarDeudas ? '- Quitar deudas' : '+ Incluir deudas'}
                  </button>
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-500 font-mono font-bold">$</span>
                  <input
                    type="text"
                    value={salario === 0 ? "" : formatCOP(salario)}
                    onChange={(e) => handleInputChange(e.target.value, setSalario)}
                    className={`w-full border p-4 pl-8 rounded-2xl outline-none font-mono text-lg transition-all ${darkMode ? 'bg-slate-800/50 border-white/10 text-cyan-400 focus:ring-2 focus:ring-cyan-500' : 'bg-slate-50 border-slate-200 text-cyan-600 focus:ring-2 focus:ring-cyan-400'}`}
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
                      <div className={`p-4 rounded-2xl border-2 border-dashed ${darkMode ? 'bg-red-500/5 border-red-500/20' : 'bg-red-50 border-red-200'}`}>
                        <label className={`text-[10px] font-black uppercase mb-2 block ${darkMode ? 'text-red-400' : 'text-red-600'}`}>
                          Pagos mensuales de otras deudas (Bancos, Tarjetas):
                        </label>
                        <div className="relative">
                          <span className={`absolute left-4 top-1/2 -translate-y-1/2 font-mono font-bold ${darkMode ? 'text-red-400' : 'text-red-500'}`}>$</span>
                          <input
                            type="text"
                            value={deudas === 0 ? "" : formatCOP(deudas)}
                            onChange={(e) => handleInputChange(e.target.value, setDeudas)}
                            className={`w-full bg-transparent border-b-2 p-2 pl-8 outline-none font-mono font-bold transition-all ${darkMode ? 'border-red-500/30 text-red-400 focus:border-red-500' : 'border-red-200 text-red-600 focus:border-red-500'}`}
                            placeholder="0"
                          />
                        </div>
                        <p className={`text-[9px] mt-2 italic ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                          * Esto nos permite darte un resultado de aprobación mucho más real.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!mostrarDeudas && (
                  <p className={`text-[9px] uppercase font-bold tracking-tight px-2 ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
                    * Usamos esto para medir tu capacidad de pago
                  </p>
                )}
              </div>
            </div>

            {/* Plazo */}
            <div className={`space-y-4 pt-4 border-t ${darkMode ? 'border-white/5' : 'border-slate-100'}`}>
              <label className={`text-xs font-black uppercase flex items-center gap-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}><Clock size={14} /> Plazo de Financiación: {plazo} meses</label>
              <div className="flex justify-between gap-2 overflow-x-auto pb-2">
                {[12, 24, 36, 48, 60, 72, 84].map((m) => (
                  <button key={m} onClick={() => setPlazo(m)} className={`min-w-[60px] flex-1 py-3 rounded-xl font-bold text-xs transition-all ${plazo === m ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : darkMode ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{m}m</button>
                ))}
              </div>
            </div>
          </div>

          {/* PANEL DERECHO (ESTADO) */}
          <div className="lg:col-span-1">
            <div className={`border p-8 rounded-[2.5rem] sticky top-24 shadow-2xl transition-all ${darkMode ? 'bg-gradient-to-b from-slate-800 to-slate-900 border-white/10' : 'bg-white border-slate-200'}`}>
              <h3 className={`text-center text-xs font-black uppercase tracking-[0.2em] mb-8 ${darkMode ? 'text-slate-400' : 'text-slate-400'}`}>Estado de Aprobación</h3>
              <div className={`px-4 py-2  hidden sm:flex items-center gap-2 text-center ${darkMode ? ' border-white/10' : 'bg-slate-100 border-slate-200'}`}>
                <TrendingUp size={16} className="text-green-500" />
                <span className={`text-[10px] font-black ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>TASA 1.3% NM</span>
              </div>
              <div className="space-y-6">
                <div className={`py-8 border-y text-center rounded-3xl ${darkMode ? 'border-white/5 bg-black/20' : 'border-slate-100 bg-slate-50'}`}>
                  <span className="text-slate-500 text-[10px] font-black uppercase block mb-2">Cuota Mensual Estimada</span>
                  <span className={`text-4xl font-black font-mono transition-colors ${esAptoGlobal ? (darkMode ? 'text-cyan-400' : 'text-cyan-600') : 'text-red-500'}`}>${formatCOP(cuotaEstimada)}</span>
                </div>
                <div className={`p-4 rounded-2xl flex items-center gap-3 ${esAptoGlobal ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                  {esAptoGlobal ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                  <p className="text-[10px] font-black leading-tight uppercase">{esAptoGlobal ? 'Perfil apto para este crédito' : 'Supera capacidad de endeudamiento'}</p>
                </div>
                <button
                  disabled={!esAptoGlobal}
                  onClick={() => contactarAsesor({ nombre: "Plan Personalizado", tipo: "A medida", precio: valorVehiculo }, cuotaEstimada)}
                  className={`w-full py-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all ${esAptoGlobal ? (darkMode ? 'bg-white text-black hover:bg-cyan-500' : 'bg-slate-900 text-white hover:bg-cyan-600') : 'bg-slate-300 text-slate-500 cursor-not-allowed'}`}
                >
                  <Smartphone size={20} /> AGENDAR CITA
                </button>
              </div>
            </div>
          </div>
        </div>

      </header>

      {/* SECCIÓN CATÁLOGO */}
      <section className="max-w-6xl mx-auto px-6">
        <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-t pt-12 ${darkMode ? 'border-white/5' : 'border-slate-200'}`}>
          <h2 className="text-2xl font-black uppercase tracking-tight">Opciones para ti</h2>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['Todos', 'Vehiculo', 'Camioneta', 'Electrico', 'Camion'].map((tipo) => (
              <button
                key={tipo}
                onClick={() => setTipoSeleccionado(tipo)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${tipoSeleccionado === tipo ? 'bg-cyan-500 border-cyan-500 text-black shadow-lg' : darkMode ? 'bg-slate-900 border-white/10 text-slate-400' : 'bg-white border-slate-200 text-slate-500 hover:border-cyan-400'}`}
              >
                {tipo}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {catalogoFiltrado.length > 0 ? (
              catalogoFiltrado.map((auto) => {
                const cuotaAuto = calcularCuotaDinamica(Math.max(auto.precio - ahorro, 0), plazo);
                const ratio = cuotaAuto / salario;
                let status = { label: 'REVISAR', color: 'bg-red-500', text: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' };
                if (ratio < 0.35 && cuotaAuto > 0) status = { label: 'APROBADO', color: 'bg-green-500', text: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/30' };
                else if (ratio >= 0.35 && ratio <= 0.45) status = { label: 'PRE-APROBADO', color: 'bg-orange-500', text: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/30' };

                return (
                  <motion.div
                    key={auto.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                    className={`border-2 ${status.border} rounded-[2.5rem] overflow-hidden group transition-all duration-500 ${darkMode ? 'bg-slate-900/40 hover:shadow-cyan-500/10' : 'bg-white hover:shadow-xl shadow-sm'}`}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img src={auto.img} alt={auto.nombre} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className={`absolute top-4 right-4 ${status.color} text-black text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg`}>{status.label}</div>
                      <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold text-cyan-400 border border-cyan-500/30">{auto.tipo}</div>
                    </div>
                    <div className="p-8 space-y-5">
                      <div className="flex justify-between items-start">
                        <h3 className="text-xl font-bold">{auto.nombre}</h3>
                        <span className={`text-sm font-mono font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>$ {formatCOP(auto.precio)}</span>
                      </div>
                      <div className={`p-5 rounded-2xl ${status.bg} border border-white/5 flex justify-between items-center`}>
                        <span className="text-[10px] font-black text-slate-500 uppercase">Cuota Mensual</span>
                        <span className={`text-xl font-black font-mono ${status.text}`}>${formatCOP(cuotaAuto)}</span>
                      </div>
                      <button onClick={() => contactarAsesor(auto, cuotaAuto)} className={`w-full py-4 text-xs font-black rounded-2xl transition-all uppercase tracking-widest shadow-lg ${darkMode ? 'bg-slate-800 text-white hover:bg-cyan-500 hover:text-black' : 'bg-slate-100 text-slate-900 hover:bg-cyan-500 hover:text-white'}`}>Consultar</button>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className={`col-span-full py-20 text-center rounded-[3rem] border-2 border-dashed ${darkMode ? 'bg-slate-900/20 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                <p className="text-slate-400 italic">No hay resultados para este filtro.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

export default App;