import { Car, TrendingUp, Sun, Moon } from 'lucide-react';

interface NavbarProps {
    darkMode: boolean;
    onToggleDarkMode: () => void;
}

export function Navbar({ darkMode, onToggleDarkMode }: NavbarProps) {
    return (
        <nav
            className={`border-b sticky top-0 z-50 transition-colors backdrop-blur-md ${darkMode
                    ? 'border-white/5 bg-[#020617]/80'
                    : 'border-slate-200 bg-white/80'
                }`}
        >
            <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="bg-cyan-500 p-2 rounded-xl shadow-lg">
                        <Car className="text-black" size={24} />
                    </div>
                    <span className="text-xl font-black tracking-tighter uppercase italic">
                        Auto<span className="text-cyan-500">Flow</span>
                    </span>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-4">
                    <div
                        className={`px-4 py-2 rounded-full hidden sm:flex items-center gap-2 border ${darkMode
                                ? 'bg-slate-900 border-white/10'
                                : 'bg-slate-100 border-slate-200'
                            }`}
                    >
                        <TrendingUp size={16} className="text-green-500" />
                        <span
                            className={`text-[10px] font-black uppercase tracking-widest ${darkMode ? 'text-slate-400' : 'text-slate-600'
                                }`}
                        >
                            Tasa 1.3% NM
                        </span>
                    </div>

                    <button
                        onClick={onToggleDarkMode}
                        className={`p-3 rounded-xl border transition-all ${darkMode
                                ? 'bg-slate-800 border-white/10 text-yellow-400'
                                : 'bg-white border-slate-200 text-slate-600 shadow-sm'
                            }`}
                    >
                        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>
            </div>
        </nav>
    );
}