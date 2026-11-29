import { useState, useMemo, useEffect } from 'react';
import { CURRICULUM_SUBJECTS } from './data/curriculum';
import {
  CampoFormacion,
  ComputedStatus,
  ProgressMap,
  Subject,
  SubjectEvaluation,
  SubjectProgress,
} from './types/curriculum';
import {
  calculateCareerStats,
  evaluateSubject,
  getSubjectDisplayName,
} from './utils/correlativities';
import {
  exportProgressJson,
  loadProgress,
  parseImportedProgress,
  saveProgress,
} from './utils/storage';
import { HeaderStats } from './components/HeaderStats';
import { SubjectCard } from './components/SubjectCard';
import { SubjectModal } from './components/SubjectModal';

const YEARS: Array<{ year: 1 | 2 | 3 | 4; title: string; subtitle: string }> = [
  { year: 1, title: '1° Año', subtitle: '672 hs reloj' },
  { year: 2, title: '2° Año', subtitle: '736 hs reloj' },
  { year: 3, title: '3° Año', subtitle: '768 hs + UCO 64 hs' },
  { year: 4, title: '4° Año', subtitle: '768 hs reloj' },
];

export function App() {
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [hoveredSubjectId, setHoveredSubjectId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<ComputedStatus | 'all'>('all');
  const [campoFilter, setCampoFilter] = useState<CampoFormacion | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'ok' | 'err' } | null>(
    null
  );

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const evaluations = useMemo(() => {
    const map = new Map<string, SubjectEvaluation>();
    for (const s of CURRICULUM_SUBJECTS) {
      map.set(s.id, evaluateSubject(s, progress));
    }
    return map;
  }, [progress]);

  const stats = useMemo(() => calculateCareerStats(progress), [progress]);

  const hoveredRelations = useMemo(() => {
    const prereqIds = new Set<string>();
    const unlockIds = new Set<string>();
    if (!hoveredSubjectId) return { prereqIds, unlockIds };
    const evalHovered = evaluations.get(hoveredSubjectId);
    if (!evalHovered) return { prereqIds, unlockIds };

    for (const check of evalHovered.checks) {
      for (const id of check.subjectIds) prereqIds.add(id);
    }
    for (const id of evalHovered.unlocksIds) {
      unlockIds.add(id);
    }
    return { prereqIds, unlockIds };
  }, [hoveredSubjectId, evaluations]);

  const handleUpdateSubject = (subjectId: string, updated: SubjectProgress) => {
    setProgress((prev) => ({
      ...prev,
      [subjectId]: updated,
    }));
  };

  const handleExport = () => {
    exportProgressJson(progress);
    setToast({ message: 'Respaldo exportado en formato JSON.', type: 'ok' });
  };

  const handleImport = async (file: File) => {
    try {
      const text = await file.text();
      const imported = parseImportedProgress(text);
      setProgress(imported);
      setToast({ message: 'Progreso importado correctamente.', type: 'ok' });
    } catch {
      setToast({
        message: 'No se pudo importar el archivo. Verificá que sea un JSON válido.',
        type: 'err',
      });
    }
  };

  const handleReset = () => {
    if (
      window.confirm(
        '¿Estás seguro de reiniciar todo tu progreso académico? Esta acción no se puede deshacer.'
      )
    ) {
      setProgress({});
      setSelectedSubject(null);
      setToast({ message: 'Progreso reiniciado.', type: 'ok' });
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <HeaderStats
        stats={stats}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        campoFilter={campoFilter}
        onCampoFilterChange={setCampoFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onExport={handleExport}
        onImport={handleImport}
        onReset={handleReset}
      />

      {toast && (
        <div className="fixed bottom-4 right-4 z-50">
          <div
            className={`px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium text-white ${
              toast.type === 'ok' ? 'bg-emerald-600' : 'bg-rose-600'
            }`}
          >
            {toast.message}
          </div>
        </div>
      )}

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
          {YEARS.map(({ year, title, subtitle }) => {
            const yearSubjects = CURRICULUM_SUBJECTS.filter((s) => s.year === year);
            const accreditedInYear = yearSubjects.filter(
              (s) => evaluations.get(s.id)?.computedStatus === 'acreditada'
            ).length;

            const filteredSubjects = yearSubjects.filter((s) => {
              const evalSub = evaluations.get(s.id)!;
              if (statusFilter !== 'all' && evalSub.computedStatus !== statusFilter) {
                return false;
              }
              if (campoFilter !== 'all' && s.campo !== campoFilter) {
                return false;
              }
              if (normalizedQuery) {
                const name = getSubjectDisplayName(s, progress).toLowerCase();
                if (!name.includes(normalizedQuery)) return false;
              }
              return true;
            });

            return (
              <section
                key={year}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col"
              >
                <div className="px-4 py-3 bg-slate-800 text-white flex items-center justify-between">
                  <div>
                    <h2 className="font-bold text-base">{title}</h2>
                    <p className="text-xs text-slate-300">{subtitle}</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-700 text-emerald-300">
                    {accreditedInYear}/{yearSubjects.length}
                  </span>
                </div>

                <div className="p-3 space-y-2.5">
                  {filteredSubjects.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-6">
                      Sin materias que coincidan con el filtro.
                    </p>
                  ) : (
                    filteredSubjects.map((subject) => {
                      const evaluation = evaluations.get(subject.id)!;
                      return (
                        <SubjectCard
                          key={subject.id}
                          subject={subject}
                          evaluation={evaluation}
                          progress={progress}
                          isHighlightedPrereq={hoveredRelations.prereqIds.has(subject.id)}
                          isHighlightedUnlock={hoveredRelations.unlockIds.has(subject.id)}
                          onSelect={setSelectedSubject}
                          onHover={setHoveredSubjectId}
                        />
                      );
                    })
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      {selectedSubject && (
        <SubjectModal
          subject={selectedSubject}
          evaluation={evaluations.get(selectedSubject.id)!}
          progress={progress}
          onClose={() => setSelectedSubject(null)}
          onUpdate={handleUpdateSubject}
          onNavigateSubject={(target) => setSelectedSubject(target)}
        />
      )}
    </div>
  );
}

export default App;
