import React from 'react';
import {
  CheckCircle2,
  Clock,
  Lock,
  CircleDot,
  Sparkles,
  FileCheck2,
} from 'lucide-react';
import {
  ComputedStatus,
  ProgressMap,
  Subject,
  SubjectEvaluation,
} from '../types/curriculum';
import { getSubjectDisplayName } from '../utils/correlativities';

interface SubjectCardProps {
  subject: Subject;
  evaluation: SubjectEvaluation;
  progress: ProgressMap;
  hasActiveHover: boolean;
  isHovered: boolean;
  isHighlightedPrereq: boolean;
  isHighlightedUnlock: boolean;
  onSelect: (subject: Subject) => void;
  onHover: (subjectId: string | null) => void;
}

const STATUS_STYLES: Record<
  ComputedStatus,
  {
    card: string;
    badge: string;
    label: string;
    Icon: React.FC<{ className?: string }>;
  }
> = {
  acreditada: {
    card: 'bg-emerald-50/90 dark:bg-emerald-950/45 border-emerald-400 dark:border-emerald-700 hover:border-emerald-600 dark:hover:border-emerald-500 text-emerald-950 dark:text-emerald-100',
    badge: 'bg-emerald-600 text-white',
    label: 'Acreditada',
    Icon: CheckCircle2,
  },
  cursada_aprobada: {
    card: 'bg-sky-50/90 dark:bg-sky-950/45 border-sky-400 dark:border-sky-700 hover:border-sky-600 dark:hover:border-sky-500 text-sky-950 dark:text-sky-100',
    badge: 'bg-sky-500 text-white',
    label: 'Cursada',
    Icon: Clock,
  },
  habilitada: {
    card: 'bg-rose-50/90 dark:bg-rose-950/45 border-rose-400 dark:border-rose-700 hover:border-rose-600 dark:hover:border-rose-500 text-rose-950 dark:text-rose-100',
    badge: 'bg-rose-600 text-white',
    label: 'Sin cursar',
    Icon: CircleDot,
  },
  bloqueada: {
    card: 'bg-orange-50/90 dark:bg-orange-950/40 border-orange-300 dark:border-orange-800 hover:border-orange-500 dark:hover:border-orange-600 text-orange-950 dark:text-orange-100',
    badge: 'bg-orange-500 text-white',
    label: 'Bloqueada',
    Icon: Lock,
  },
};

const CAMPO_COLORS: Record<string, string> = {
  CFG: 'bg-violet-100 dark:bg-violet-950/80 text-violet-800 dark:text-violet-300 border-violet-200 dark:border-violet-800',
  CFE: 'bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800',
  CPD: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  UCO: 'bg-fuchsia-100 dark:bg-fuchsia-950/80 text-fuchsia-800 dark:text-fuchsia-300 border-fuchsia-200 dark:border-fuchsia-800',
};

export const SubjectCard: React.FC<SubjectCardProps> = ({
  subject,
  evaluation,
  progress,
  hasActiveHover,
  isHovered,
  isHighlightedPrereq,
  isHighlightedUnlock,
  onSelect,
  onHover,
}) => {
  const { computedStatus } = evaluation;
  const style = STATUS_STYLES[computedStatus];
  const StatusIcon = style.Icon;
  const entry = progress[subject.id];
  const displayName = getSubjectDisplayName(subject, progress);

  const isRelated = isHovered || isHighlightedPrereq || isHighlightedUnlock;

  // Sin cambios de tamaño en hover (cero saltos de layout / parpadeos)
  let hoverVisualClass = '';
  if (isHovered) {
    hoverVisualClass =
      'ring-2 ring-slate-900 dark:ring-white ring-offset-1 dark:ring-offset-slate-900 shadow-md z-10';
  } else if (isHighlightedPrereq) {
    hoverVisualClass =
      'ring-2 ring-indigo-500 dark:ring-indigo-400 ring-offset-1 dark:ring-offset-slate-900 shadow-md z-10';
  } else if (isHighlightedUnlock) {
    hoverVisualClass =
      'ring-2 ring-emerald-500 dark:ring-emerald-400 ring-offset-1 dark:ring-offset-slate-900 shadow-md z-10';
  } else if (hasActiveHover && !isRelated) {
    hoverVisualClass = 'opacity-35';
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(subject)}
      onMouseEnter={() => onHover(subject.id)}
      onMouseLeave={() => onHover(null)}
      className={`relative w-full text-left rounded-lg border px-2.5 py-2 transition-opacity duration-150 shadow-2xs hover:shadow-sm cursor-pointer flex flex-col gap-1 ${style.card} ${hoverVisualClass}`}
    >
      {/* Top compact row */}
      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1 min-w-0 truncate">
          <span
            className={`text-[9px] font-bold px-1 py-0.2 rounded border shrink-0 ${CAMPO_COLORS[subject.campo]}`}
          >
            {subject.campo}
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-300 truncate">
            {subject.formato === 'Práctica Docente' ? 'Práctica' : subject.formato} •{' '}
            {subject.regimen === 'Anual' ? 'Anual' : 'Cuat.'} • {subject.hours}h
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {isHighlightedPrereq && (
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-600 text-white">
              Req.
            </span>
          )}
          {isHighlightedUnlock && (
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-600 text-white">
              Habilita
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1 text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${style.badge}`}
          >
            <StatusIcon className="w-2.5 h-2.5" />
            {style.label}
          </span>
        </div>
      </div>

      {/* Title + inline persistent badges */}
      <div className="flex items-baseline justify-between gap-1.5">
        <span className="font-semibold text-[13px] leading-snug">{displayName}</span>
        <div className="flex items-center gap-1 shrink-0">
          {subject.isOutOfYear && (
            <span
              className="inline-flex items-center gap-0.5 text-[9px] font-medium px-1 py-0.2 rounded bg-fuchsia-100 dark:bg-fuchsia-950 text-fuchsia-800 dark:text-fuchsia-300"
              title="Unidad curricular por fuera de año (se cursa desde 3°)"
            >
              <Sparkles className="w-2.5 h-2.5" />
              Opt.
            </span>
          )}
          {computedStatus === 'acreditada' && typeof entry?.grade === 'number' && (
            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-700 text-white">
              {entry.grade}
            </span>
          )}
          {evaluation.canTakeLibre &&
            entry?.finalLibre &&
            computedStatus !== 'bloqueada' && (
              <span
                className="inline-flex items-center gap-0.5 text-[9px] font-semibold px-1 py-0.2 rounded bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700"
                title="Final libre"
              >
                <FileCheck2 className="w-2.5 h-2.5" />
                Libre
              </span>
            )}
        </div>
      </div>
    </button>
  );
};
