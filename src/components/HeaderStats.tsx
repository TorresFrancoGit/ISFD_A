import React, { useRef } from 'react';
import {
  Download,
  Upload,
  RotateCcw,
  Search,
  GraduationCap,
  Award,
  Clock,
  BookOpen,
  Sun,
  Moon,
  Printer,
  X,
} from 'lucide-react';
import { CampoFormacion, ComputedStatus } from '../types/curriculum';
import { CareerStats } from '../utils/correlativities';

interface HeaderStatsProps {
  stats: CareerStats;
  statusFilter: ComputedStatus | 'all';
  onStatusFilterChange: (filter: ComputedStatus | 'all') => void;
  campoFilter: CampoFormacion | 'all';
  onCampoFilterChange: (filter: CampoFormacion | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
  onReset: () => void;
}

export const HeaderStats: React.FC<HeaderStatsProps> = ({
  stats,
  statusFilter,
  onStatusFilterChange,
  campoFilter,
  onCampoFilterChange,
  searchQuery,
  onSearchChange,
  isDark,
  onToggleDark,
  onExport,
  onImport,
  onReset,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file);
      e.target.value = '';
    }
  };

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xs sticky top-0 z-30 transition-colors">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-2.5 space-y-2.5">
        {/* Top row: Title + Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-600 text-white rounded-xl shadow-xs shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-tight">
                Profesorado de Educación Secundaria en Biología
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                Diseño Curricular 2022 (Res. 3605/22) • Seguimiento Académico y Correlatividades
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleDark}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
              title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              aria-label="Cambiar tema"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isDark ? 'Claro' : 'Oscuro'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              title="Imprimir o guardar reporte en PDF"
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </button>
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
              title="Exportar progreso a JSON"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
              title="Importar progreso desde JSON"
            >
              <Upload className="w-3.5 h-3.5" />
              Importar
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 rounded-lg transition-colors cursor-pointer"
              title="Reiniciar todo el progreso"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          </div>
        </div>

        {/* Metrics & Legend */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 flex items-center gap-2.5">
            <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 rounded-lg">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Avance de carrera</div>
              <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                {stats.percentageBySubjects}%{' '}
                <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                  ({stats.acreditadas}/{stats.totalSubjects})
                </span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-1 rounded-full mt-1 overflow-hidden">
                <div
                  className="bg-emerald-500 h-full transition-all duration-300"
                  style={{ width: `${stats.percentageBySubjects}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 flex items-center gap-2.5">
            <div className="p-1.5 bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300 rounded-lg">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Horas acreditadas</div>
              <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                {stats.completedHours}{' '}
                <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                  / {stats.totalHours}h ({stats.percentageByHours}%)
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 flex items-center gap-2.5">
            <div className="p-1.5 bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 rounded-lg">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Promedio parcial</div>
              <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                {stats.partialAverage !== null ? stats.partialAverage.toFixed(2) : '—'}
                {stats.gradedCount > 0 && (
                  <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400 ml-1">
                    ({stats.gradedCount} {stats.gradedCount === 1 ? 'nota' : 'notas'})
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Color Legend / Quick Status Filter Pills */}
          <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-1.5 flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(statusFilter === 'acreditada' ? 'all' : 'acreditada')
              }
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium transition cursor-pointer ${
                statusFilter === 'acreditada'
                  ? 'bg-emerald-600 text-white ring-2 ring-emerald-400'
                  : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900/80'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              Acred. ({stats.acreditadas})
            </button>

            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(
                  statusFilter === 'cursada_aprobada' ? 'all' : 'cursada_aprobada'
                )
              }
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium transition cursor-pointer ${
                statusFilter === 'cursada_aprobada'
                  ? 'bg-sky-600 text-white ring-2 ring-sky-400'
                  : 'bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 hover:bg-sky-200 dark:hover:bg-sky-900/80'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              Cursada ({stats.cursadasAprobadas})
            </button>

            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(statusFilter === 'habilitada' ? 'all' : 'habilitada')
              }
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium transition cursor-pointer ${
                statusFilter === 'habilitada'
                  ? 'bg-rose-600 text-white ring-2 ring-rose-400'
                  : 'bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 hover:bg-rose-200 dark:hover:bg-rose-900/80'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              Sin cursar ({stats.habilitadas})
            </button>

            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(statusFilter === 'bloqueada' ? 'all' : 'bloqueada')
              }
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium transition cursor-pointer ${
                statusFilter === 'bloqueada'
                  ? 'bg-orange-500 text-white ring-2 ring-orange-400'
                  : 'bg-orange-100 dark:bg-orange-950/80 text-orange-800 dark:text-orange-300 hover:bg-orange-200 dark:hover:bg-orange-900/80'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              Bloq. ({stats.bloqueadas})
            </button>
          </div>
        </div>

        {/* Search & Filters row */}
        <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar materia..."
              className="w-full pl-8 pr-7 py-1 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                title="Limpiar búsqueda"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'CFG', 'CFE', 'CPD', 'UCO'] as const).map((campo) => (
              <button
                key={campo}
                type="button"
                onClick={() => onCampoFilterChange(campo)}
                className={`px-2 py-0.5 text-[11px] font-semibold rounded-md transition cursor-pointer ${
                  campoFilter === campo
                    ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {campo === 'all' ? 'Todos los campos' : campo}
              </button>
            ))}
            {statusFilter !== 'all' && (
              <button
                type="button"
                onClick={() => onStatusFilterChange('all')}
                className="px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 underline hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Ver todas
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
