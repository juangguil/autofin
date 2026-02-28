import { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { SimuladorForm } from './components/SimuladorForm';
import { EstadoAprobacion } from './components/EstadoAprobacion';
import { CatalogoVehiculos } from './components/CatalogoVehiculos';
import { FiltroTipo } from './data/catalogo';
import {
  calcularCuotaMensual,
  calcularCapacidadEndeudamiento,
  evaluarAptitud,
  construirMensajeWhatsApp,
  WHATSAPP_NUMERO,
} from './utils/financiero';

export default function App() {
  // --- Estado global del simulador ---
  const [salario, setSalario] = useState(0);
  const [ahorro, setAhorro] = useState(0);
  const [valorVehiculo, setValorVehiculo] = useState(0);
  const [plazo, setPlazo] = useState(12);
  const [deudas, setDeudas] = useState(0);
  const [mostrarDeudas, setMostrarDeudas] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [tipoSeleccionado, setTipoSeleccionado] = useState<FiltroTipo>('Todos');

  // --- Cálculos derivados ---
  const montoAFinanciar = useMemo(
    () => Math.max(valorVehiculo - ahorro, 0),
    [valorVehiculo, ahorro]
  );

  const cuotaEstimada = useMemo(
    () => calcularCuotaMensual(montoAFinanciar, plazo),
    [montoAFinanciar, plazo]
  );

  const capacidadEndeudamiento = useMemo(
    () => calcularCapacidadEndeudamiento(salario, deudas),
    [salario, deudas]
  );

  const aptitud = useMemo(
    () => evaluarAptitud(cuotaEstimada, capacidadEndeudamiento, salario),
    [cuotaEstimada, capacidadEndeudamiento, salario]
  );

  // --- Acción de agendar cita desde el panel principal ---
  const handleAgendarCita = () => {
    const mensaje = construirMensajeWhatsApp({
      nombre: 'Plan Personalizado',
      tipo: 'A medida',
      precio: valorVehiculo,
      ahorro,
      plazo,
      cuota: cuotaEstimada,
    });
    window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${mensaje}`, '_blank');
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 font-sans pb-20 ${darkMode ? 'bg-[#020617] text-slate-100' : 'bg-slate-50 text-slate-900'
        }`}
    >
      {/* Barra de navegación */}
      <Navbar darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />

      {/* Sección principal: simulador */}
      <header className="max-w-6xl mx-auto pt-12 pb-20 px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
            Simulador de <span className="text-cyan-500">Viabilidad</span>
          </h1>
          <p className={darkMode ? 'text-slate-400' : 'text-slate-500 font-medium'}>
            Tu próximo vehículo con tasa fija preferencial.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Formulario de simulación */}
          <SimuladorForm
            darkMode={darkMode}
            salario={salario}
            ahorro={ahorro}
            valorVehiculo={valorVehiculo}
            plazo={plazo}
            deudas={deudas}
            mostrarDeudas={mostrarDeudas}
            montoAFinanciar={montoAFinanciar}
            onSalarioChange={setSalario}
            onAhorroChange={setAhorro}
            onValorVehiculoChange={setValorVehiculo}
            onPlazoChange={setPlazo}
            onDeudasChange={setDeudas}
            onToggleDeudas={() => setMostrarDeudas((v) => !v)}
          />

          {/* Panel de estado de aprobación */}
          <EstadoAprobacion
            darkMode={darkMode}
            cuotaEstimada={cuotaEstimada}
            aptitud={aptitud}
            onAgendarCita={handleAgendarCita}
          />
        </div>
      </header>

      {/* Catálogo de vehículos */}
      <CatalogoVehiculos
        darkMode={darkMode}
        ahorro={ahorro}
        plazo={plazo}
        salario={salario}
        deudas={deudas}
        valorVehiculo={valorVehiculo}
        tipoSeleccionado={tipoSeleccionado}
        onTipoChange={setTipoSeleccionado}
      />
    </div>
  );
}