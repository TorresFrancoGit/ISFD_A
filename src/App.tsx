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
  loadDarkMode,
  loadProgress,
  parseImportedProgress,
  saveDarkMode,
  saveProgress,
} from './utils/storage';
import { HeaderStats } from './components/HeaderStats';
import { SubjectCard } from './components/SubjectCard';
import { SubjectModal } from './components/SubjectModal';
// Prueba
const YEARS: Array<{ year: 1 | 2 | 3 | 4; title: string; subtitle: string }> = [
  { year: 1, title: '1° Año', subtitle: '672 hs reloj' },
  { year: 2, title: '2° Año', subtitle: '736 hs reloj' },
  { year: 3, title: '3° Año', subtitle: '768 hs + UCO 64 hs' },
  { year: 4, title: '4° Año', subtitle: '768 hs reloj' },
];

export function App() {
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [isDark, setIsDark] = useState<boolean>(() => loadDarkMode());
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [modalListSnapshot, setModalListSnapshot] = useState<Subject[]>(CURRICULUM_SUBJECTS);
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
    document.documentElement.classList.toggle('dark', isDark);
    saveDarkMode(isDark);
  }, [isDark]);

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

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleOrderedSubjects = useMemo(() => {
    return CURRICULUM_SUBJECTS.filter((s) => {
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
  }, [evaluations, statusFilter, campoFilter, normalizedQuery, progress]);

  const handleOpenSubject = (subject: Subject) => {
    setModalListSnapshot(
      visibleOrderedSubjects.length > 0 ? visibleOrderedSubjects : CURRICULUM_SUBJECTS
    );
    setSelectedSubject(subject);
  };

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

  const hasActiveHover = hoveredSubjectId !== null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950 transition-colors">
      <HeaderStats
        stats={stats}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        campoFilter={campoFilter}
        onCampoFilterChange={setCampoFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
        onExport={handleExport}
        onImport={handleImport}
        onReset={handleReset}
      />

      {toast && (
        <div className="fixed bottom-4 right-4 z-50">
          <div
            className={`px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium text-white ${toast.type === 'ok' ? 'bg-emerald-600' : 'bg-rose-600'
              }`}
          >
            {toast.message}
          </div>
        </div>
      )}

      <main className="max-w-[1440px] w-full mx-auto px-3 sm:px-5 py-4 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5 items-start">
          {YEARS.map(({ year, title, subtitle }) => {
            const yearSubjects = CURRICULUM_SUBJECTS.filter((s) => s.year === year);
            const accreditedInYear = yearSubjects.filter(
              (s) => evaluations.get(s.id)?.computedStatus === 'acreditada'
            ).length;

            const filteredSubjects = visibleOrderedSubjects.filter(
              (s) => s.year === year
            );

            return (
              <section
                key={year}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col"
              >
                <div className="px-3.5 py-2.5 bg-slate-800 dark:bg-slate-800/90 text-white flex items-center justify-between">
                  <div>
                    <h2 className="font-bold text-sm sm:text-base leading-tight">{title}</h2>
                    <p className="text-[11px] text-slate-300">{subtitle}</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-700 text-emerald-300">
                    {accreditedInYear}/{yearSubjects.length}
                  </span>
                </div>

                <div
                  className="p-2 space-y-1.5"
                  onMouseLeave={() => setHoveredSubjectId(null)}
                >
                  {filteredSubjects.length === 0 ? (
                    <p className="text-xs text-slate-400 dark:text-slate-500 text-center py-6">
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
                          hasActiveHover={hasActiveHover}
                          isHovered={hoveredSubjectId === subject.id}
                          isHighlightedPrereq={hoveredRelations.prereqIds.has(subject.id)}
                          isHighlightedUnlock={hoveredRelations.unlockIds.has(subject.id)}
                          onSelect={handleOpenSubject}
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
          subjectList={modalListSnapshot}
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
