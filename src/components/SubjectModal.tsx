import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Clock,
  CircleDot,
  ArrowRight,
  FileCheck2,
  Edit3,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  AcademicStatus,
  ProgressMap,
  Subject,
  SubjectEvaluation,
  SubjectProgress,
} from '../types/curriculum';
import { CURRICULUM_SUBJECTS } from '../data/curriculum';
import { getSubjectDisplayName } from '../utils/correlativities';

interface SubjectModalProps {
  subject: Subject;
  subjectList: Subject[];
  evaluation: SubjectEvaluation;
  progress: ProgressMap;
  onClose: () => void;
  onUpdate: (subjectId: string, updated: SubjectProgress) => void;
  onNavigateSubject: (subject: Subject) => void;
}

const subjectMap = new Map(CURRICULUM_SUBJECTS.map((s) => [s.id, s]));

export const SubjectModal: React.FC<SubjectModalProps> = ({
  subject,
  subjectList,
  evaluation,
  progress,
  onClose,
  onUpdate,
  onNavigateSubject,
}) => {
  const current: SubjectProgress = progress[subject.id] ?? { status: 'sin_cursar' };
  const [gradeInput, setGradeInput] = useState<string>(
    typeof current.grade === 'number' ? String(current.grade) : ''
  );
  const [customName, setCustomName] = useState<string>(current.customName ?? '');
  const [notes, setNotes] = useState<string>(current.notes ?? '');

  useEffect(() => {
    const entry = progress[subject.id] ?? { status: 'sin_cursar' };
    setGradeInput(typeof entry.grade === 'number' ? String(entry.grade) : '');
    setCustomName(entry.customName ?? '');
    setNotes(entry.notes ?? '');
  }, [subject.id, progress]);

  const activeList = subjectList.length > 0 ? subjectList : CURRICULUM_SUBJECTS;
  const currentIdx = activeList.findIndex((s) => s.id === subject.id);
  const effectiveList = currentIdx >= 0 ? activeList : CURRICULUM_SUBJECTS;
  const effectiveIdx =
    currentIdx >= 0
      ? currentIdx
      : CURRICULUM_SUBJECTS.findIndex((s) => s.id === subject.id);

  const prevSubject = effectiveIdx > 0 ? effectiveList[effectiveIdx - 1] : null;
  const nextSubject =
    effectiveIdx >= 0 && effectiveIdx < effectiveList.length - 1
      ? effectiveList[effectiveIdx + 1]
      : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowLeft' && prevSubject) {
        e.preventDefault();
        onNavigateSubject(prevSubject);
      } else if (e.key === 'ArrowRight' && nextSubject) {
        e.preventDefault();
        onNavigateSubject(nextSubject);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSubject, nextSubject, onNavigateSubject, onClose]);

  const handleStatusChange = (newStatus: AcademicStatus) => {
    const next: SubjectProgress = {
      ...current,
      status: newStatus,
      grade: newStatus === 'acreditada' ? current.grade ?? null : null,
      finalLibre:
        newStatus === 'cursada_aprobada'
          ? false
          : evaluation.canTakeLibre
            ? current.finalLibre
            : false,
    };
    onUpdate(subject.id, next);
  };

  const handleToggleLibre = () => {
    if (!evaluation.canTakeLibre) return;
    onUpdate(subject.id, {
      ...current,
      finalLibre: !current.finalLibre,
    });
  };

  const handleGradeBlurOrChange = (val: string) => {
    setGradeInput(val);
    if (val.trim() === '') {
      onUpdate(subject.id, { ...current, grade: null });
      return;
    }
    const num = Number(val.replace(',', '.'));
    if (!Number.isNaN(num) && num >= 1 && num <= 10) {
      onUpdate(subject.id, { ...current, grade: num });
    }
  };

  const handleCustomNameSave = (name: string) => {
    setCustomName(name);
    onUpdate(subject.id, { ...current, customName: name });
  };

  const handleNotesBlur = () => {
    onUpdate(subject.id, { ...current, notes });
  };

  const displayName = getSubjectDisplayName(subject, progress);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 w-full sm:max-w-xl sm:rounded-2xl rounded-t-2xl shadow-xl border border-slate-200 dark:border-slate-800 max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 bg-slate-50 dark:bg-slate-800/60">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900">
                {subject.year}° Año{subject.isOutOfYear ? ' (Por fuera de año)' : ''}
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                {subject.campo}
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {subject.formato} • {subject.regimen} • {subject.hours} hs
              </span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {displayName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Custom Name for UCO / EOI */}
          {subject.isCustomizable && (
            <div className="bg-fuchsia-50 dark:bg-fuchsia-950/40 border border-fuchsia-200 dark:border-fuchsia-800 rounded-xl p-3.5 space-y-2">
              <label className="flex items-center gap-1.5 text-xs font-bold text-fuchsia-900 dark:text-fuchsia-300 uppercase tracking-wide">
                <Edit3 className="w-3.5 h-3.5" />
                Personalizar nombre según tu instituto
              </label>
              <input
                type="text"
                value={customName}
                onChange={(e) => handleCustomNameSave(e.target.value)}
                placeholder={subject.name}
                className="w-full px-3 py-1.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-fuchsia-300 dark:border-fuchsia-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
              />
              {subject.suggestedNames && subject.suggestedNames.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {subject.suggestedNames.map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => handleCustomNameSave(sug)}
                      className="text-[11px] px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-fuchsia-200 dark:border-fuchsia-800 text-fuchsia-800 dark:text-fuchsia-300 hover:bg-fuchsia-100 dark:hover:bg-fuchsia-900/50 transition cursor-pointer text-left"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Correlativity warning if blocked */}
          {!evaluation.canTake && current.status === 'sin_cursar' && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-300 dark:border-orange-800 text-orange-900 dark:text-orange-200 text-xs sm:text-sm">
              <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Materia bloqueada por correlatividades</p>
                <p className="text-orange-800 dark:text-orange-300">
                  Aún faltan requisitos previos para poder cursarla según el Diseño Curricular.
                </p>
              </div>
            </div>
          )}

          {/* Status Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
              Estado académico
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleStatusChange('sin_cursar')}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border-2 text-sm font-semibold transition cursor-pointer ${
                  current.status === 'sin_cursar'
                    ? evaluation.canTake
                      ? 'bg-rose-600 border-rose-600 text-white shadow-sm'
                      : 'bg-orange-500 border-orange-500 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {evaluation.canTake ? (
                  <CircleDot className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
                Sin cursar
              </button>

              <button
                type="button"
                onClick={() => handleStatusChange('cursada_aprobada')}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border-2 text-sm font-semibold transition cursor-pointer ${
                  current.status === 'cursada_aprobada'
                    ? 'bg-sky-500 border-sky-500 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <Clock className="w-4 h-4" />
                Cursada aprobada
              </button>

              <button
                type="button"
                onClick={() => handleStatusChange('acreditada')}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border-2 text-sm font-semibold transition cursor-pointer ${
                  current.status === 'acreditada'
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                Acreditada
              </button>
            </div>
          </div>

          {/* Final Libre & Nota Final */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex flex-col justify-center">
              {evaluation.canTakeLibre ? (
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={Boolean(current.finalLibre)}
                    onChange={handleToggleLibre}
                    disabled={current.status === 'cursada_aprobada'}
                    className="w-4 h-4 accent-amber-600 rounded cursor-pointer"
                  />
                  <div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                      <FileCheck2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      Final libre
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {current.status === 'cursada_aprobada'
                        ? 'Ya tiene cursada aprobada'
                        : 'Marcar para rendir o acreditar libre'}
                    </div>
                  </div>
                </label>
              ) : (
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-700 dark:text-slate-200 block">
                    Final libre no disponible
                  </span>
                  El formato <strong>{subject.formato}</strong> no admite examen libre.
                </div>
              )}
            </div>

            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Nota final (1 a 10)
              </label>
              <input
                type="number"
                min={1}
                max={10}
                step={0.5}
                disabled={current.status !== 'acreditada'}
                value={gradeInput}
                onChange={(e) => handleGradeBlurOrChange(e.target.value)}
                placeholder={
                  current.status === 'acreditada'
                    ? 'Ej: 8'
                    : 'Disponible al acreditar'
                }
                className="w-full px-3 py-1.5 text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Correlatives Checklist */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
              Requisitos de correlatividad para cursar
            </h3>
            {evaluation.checks.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                No tiene correlatividades previas.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {evaluation.checks.map((check, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-2 p-2.5 rounded-xl border text-xs sm:text-sm ${
                      check.met
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                        : 'bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800 text-orange-900 dark:text-orange-200'
                    }`}
                  >
                    {check.met ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Lock className="w-4 h-4 text-orange-500 dark:text-orange-400 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <span className="font-medium">{check.label}</span>
                      {check.subjectIds.length === 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const target = subjectMap.get(check.subjectIds[0]);
                            if (target) onNavigateSubject(target);
                          }}
                          className="ml-2 text-[11px] underline opacity-80 hover:opacity-100 cursor-pointer"
                        >
                          Ir a materia
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Unlocks */}
          {evaluation.unlocksIds.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                Habilita a ({evaluation.unlocksIds.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {evaluation.unlocksIds.map((uid) => {
                  const target = subjectMap.get(uid);
                  if (!target) return null;
                  return (
                    <button
                      key={uid}
                      type="button"
                      onClick={() => onNavigateSubject(target)}
                      className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition cursor-pointer"
                    >
                      <ArrowRight className="w-3 h-3 text-slate-500 dark:text-slate-400" />
                      {getSubjectDisplayName(target, progress)} ({target.year}°)
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Notes */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
              Notas personales
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={handleNotesBlur}
              placeholder="Profesor/a, horario, mesa de final, etc."
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Carrusel de navegación rápida entre materias */}
        <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={!prevSubject}
            onClick={() => prevSubject && onNavigateSubject(prevSubject)}
            title={
              prevSubject
                ? `Anterior: ${getSubjectDisplayName(prevSubject, progress)}`
                : 'Primera materia'
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-medium transition cursor-pointer max-w-[42%]"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {prevSubject ? getSubjectDisplayName(prevSubject, progress) : 'Anterior'}
            </span>
          </button>

          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
            {effectiveIdx + 1} / {effectiveList.length}
          </span>

          <button
            type="button"
            disabled={!nextSubject}
            onClick={() => nextSubject && onNavigateSubject(nextSubject)}
            title={
              nextSubject
                ? `Siguiente: ${getSubjectDisplayName(nextSubject, progress)}`
                : 'Última materia'
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-medium transition cursor-pointer max-w-[42%]"
          >
            <span className="truncate">
              {nextSubject ? getSubjectDisplayName(nextSubject, progress) : 'Siguiente'}
            </span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
