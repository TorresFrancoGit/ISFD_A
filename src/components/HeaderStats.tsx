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
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-4">
        {/* Top row: Title + Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div className="p-2.5 bg-emerald-600 text-white rounded-xl shadow-sm shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
                Profesorado de Educación Secundaria en Biología
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Diseño Curricular 2022 (Res. 3605/22) • Seguimiento Académico y Correlatividades
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              title="Exportar progreso a JSON"
            >
              <Download className="w-4 h-4" />
              Exportar
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              title="Importar progreso desde JSON"
            >
              <Upload className="w-4 h-4" />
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer"
              title="Reiniciar todo el progreso"
            >
              <RotateCcw className="w-4 h-4" />
              Reiniciar
            </button>
          </div>
        </div>

        {/* Metrics & Progress Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs text-slate-500">Avance de carrera</div>
              <div className="text-base sm:text-lg font-bold text-slate-900">
                {stats.percentageBySubjects}%{' '}
                <span className="text-xs font-normal text-slate-500">
                  ({stats.acreditadas}/{stats.totalSubjects} mat.)
                </span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full mt-1 overflow-hidden">
                <div
                  className="bg-emerald-500 h-full transition-all duration-300"
                  style={{ width: `${stats.percentageBySubjects}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 bg-sky-100 text-sky-700 rounded-lg">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Horas reloj acreditadas</div>
              <div className="text-base sm:text-lg font-bold text-slate-900">
                {stats.completedHours}{' '}
                <span className="text-xs font-normal text-slate-500">
                  / {stats.totalHours} hs ({stats.percentageByHours}%)
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center gap-3">
            <div className="p-2 bg-amber-100 text-amber-700 rounded-lg">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Promedio parcial</div>
              <div className="text-base sm:text-lg font-bold text-slate-900">
                {stats.partialAverage !== null ? stats.partialAverage.toFixed(2) : '—'}
                {stats.gradedCount > 0 && (
                  <span className="text-xs font-normal text-slate-500 ml-1">
                    ({stats.gradedCount} {stats.gradedCount === 1 ? 'nota' : 'notas'})
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Color Legend / Quick Status Filter Pills */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(statusFilter === 'acreditada' ? 'all' : 'acreditada')
              }
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                statusFilter === 'acreditada'
                  ? 'bg-emerald-600 text-white ring-2 ring-emerald-300'
                  : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current" />
              Acreditada ({stats.acreditadas})
            </button>

            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(
                  statusFilter === 'cursada_aprobada' ? 'all' : 'cursada_aprobada'
                )
              }
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                statusFilter === 'cursada_aprobada'
                  ? 'bg-sky-600 text-white ring-2 ring-sky-300'
                  : 'bg-sky-100 text-sky-800 hover:bg-sky-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current" />
              Cursada ({stats.cursadasAprobadas})
            </button>

            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(statusFilter === 'habilitada' ? 'all' : 'habilitada')
              }
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                statusFilter === 'habilitada'
                  ? 'bg-rose-600 text-white ring-2 ring-rose-300'
                  : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current" />
              Sin cursar ({stats.habilitadas})
            </button>

            <button
              type="button"
              onClick={() =>
                onStatusFilterChange(statusFilter === 'bloqueada' ? 'all' : 'bloqueada')
              }
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition cursor-pointer ${
                statusFilter === 'bloqueada'
                  ? 'bg-orange-500 text-white ring-2 ring-orange-300'
                  : 'bg-orange-100 text-orange-800 hover:bg-orange-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current" />
              Bloqueada ({stats.bloqueadas})
            </button>
          </div>
        </div>

        {/* Search & Filters row */}
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar materia..."
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'CFG', 'CFE', 'CPD', 'UCO'] as const).map((campo) => (
              <button
                key={campo}
                type="button"
                onClick={() => onCampoFilterChange(campo)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition cursor-pointer ${
                  campoFilter === campo
                    ? 'bg-slate-800 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {campo === 'all' ? 'Todos los campos' : campo}
              </button>
            ))}
            {statusFilter !== 'all' && (
              <button
                type="button"
                onClick={() => onStatusFilterChange('all')}
                className="px-2.5 py-1 text-xs font-medium text-slate-600 underline hover:text-slate-900 cursor-pointer"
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
