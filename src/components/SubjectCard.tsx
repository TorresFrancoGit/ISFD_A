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
  isHighlightedPrereq?: boolean;
  isHighlightedUnlock?: boolean;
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
    card: 'bg-emerald-50/90 border-emerald-400 hover:border-emerald-600 text-emerald-950',
    badge: 'bg-emerald-600 text-white',
    label: 'Acreditada',
    Icon: CheckCircle2,
  },
  cursada_aprobada: {
    card: 'bg-sky-50/90 border-sky-400 hover:border-sky-600 text-sky-950',
    badge: 'bg-sky-500 text-white',
    label: 'Cursada aprobada',
    Icon: Clock,
  },
  habilitada: {
    card: 'bg-rose-50/90 border-rose-400 hover:border-rose-600 text-rose-950',
    badge: 'bg-rose-600 text-white',
    label: 'Sin cursar',
    Icon: CircleDot,
  },
  bloqueada: {
    card: 'bg-orange-50/90 border-orange-300 hover:border-orange-500 text-orange-950 opacity-90',
    badge: 'bg-orange-500 text-white',
    label: 'Bloqueada',
    Icon: Lock,
  },
};

const CAMPO_COLORS: Record<string, string> = {
  CFG: 'bg-violet-100 text-violet-800 border-violet-200',
  CFE: 'bg-teal-100 text-teal-800 border-teal-200',
  CPD: 'bg-amber-100 text-amber-800 border-amber-200',
  UCO: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
};

export const SubjectCard: React.FC<SubjectCardProps> = ({
  subject,
  evaluation,
  progress,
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

  const highlightRing = isHighlightedPrereq
    ? 'ring-2 ring-indigo-500 ring-offset-1 shadow-md'
    : isHighlightedUnlock
      ? 'ring-2 ring-emerald-500 ring-offset-1 shadow-md'
      : '';

  return (
    <button
      type="button"
      onClick={() => onSelect(subject)}
      onMouseEnter={() => onHover(subject.id)}
      onMouseLeave={() => onHover(null)}
      className={`w-full text-left rounded-xl border-2 p-3 transition-all duration-150 shadow-xs hover:shadow-md cursor-pointer flex flex-col gap-2 ${style.card} ${highlightRing}`}
    >
      {/* Top badges */}
      <div className="flex items-center justify-between gap-1.5 flex-wrap">
        <div className="flex items-center gap-1 flex-wrap">
          <span
            className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${CAMPO_COLORS[subject.campo]}`}
          >
            {subject.campo}
          </span>
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white/80 text-slate-700 border border-slate-200/80">
            {subject.formato}
          </span>
          <span className="text-[10px] text-slate-600 font-medium">
            {subject.regimen === 'Anual' ? 'Anual' : 'Cuat.'} • {subject.hours}h
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${style.badge}`}
        >
          <StatusIcon className="w-3 h-3" />
          {style.label}
        </span>
      </div>

      {/* Subject Title */}
      <div className="font-semibold text-sm leading-snug">{displayName}</div>

      {/* Bottom extra badges */}
      <div className="flex items-center flex-wrap gap-1.5 mt-auto">
        {subject.isOutOfYear && (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-fuchsia-100 text-fuchsia-800">
            <Sparkles className="w-3 h-3" />
            Por fuera de año (3° hab.)
          </span>
        )}

        {computedStatus === 'acreditada' && typeof entry?.grade === 'number' && (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-700 text-white">
            Nota: {entry.grade}
          </span>
        )}

        {evaluation.canTakeLibre && entry?.finalLibre && computedStatus !== 'bloqueada' && (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
            <FileCheck2 className="w-3 h-3" />
            Final libre
          </span>
        )}

        {isHighlightedPrereq && (
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded">
            Requisito previo
          </span>
        )}

        {isHighlightedUnlock && (
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
            Se desbloquea
          </span>
        )}
      </div>
    </button>
  );
};
