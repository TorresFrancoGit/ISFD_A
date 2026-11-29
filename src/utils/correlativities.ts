import { CURRICULUM_SUBJECTS, TOTAL_CAREER_HOURS } from '../data/curriculum';
import {
  ComputedStatus,
  CorrelativeCheckItem,
  ProgressMap,
  Subject,
  SubjectEvaluation,
} from '../types/curriculum';

const subjectById = new Map<string, Subject>(
  CURRICULUM_SUBJECTS.map((s) => [s.id, s])
);

export function getSubjectDisplayName(subject: Subject, progress: ProgressMap): string {
  const custom = progress[subject.id]?.customName?.trim();
  return custom ? custom : subject.name;
}

function hasCursadaOrAcreditada(id: string, progress: ProgressMap): boolean {
  const st = progress[id]?.status ?? 'sin_cursar';
  return st === 'cursada_aprobada' || st === 'acreditada';
}

function hasAcreditada(id: string, progress: ProgressMap): boolean {
  return (progress[id]?.status ?? 'sin_cursar') === 'acreditada';
}

export function evaluateSubject(
  subject: Subject,
  progress: ProgressMap
): SubjectEvaluation {
  const checks: CorrelativeCheckItem[] = [];
  const { correlatives } = subject;

  // 1. Todas las materias de un año con cursada aprobada
  if (correlatives.cursadaAllYear) {
    for (const reqYear of correlatives.cursadaAllYear) {
      const yearSubjects = CURRICULUM_SUBJECTS.filter(
        (s) => s.year === reqYear && !s.isOutOfYear
      );
      const met = yearSubjects.every((s) => hasCursadaOrAcreditada(s.id, progress));
      checks.push({
        label: `Todas las unidades curriculares de ${reqYear}° año (cursada aprobada)`,
        met,
        type: 'cursada',
        subjectIds: yearSubjects.map((s) => s.id),
      });
    }
  }

  // 2. Materias específicas con cursada aprobada
  if (correlatives.cursadaAll) {
    for (const reqId of correlatives.cursadaAll) {
      const reqSub = subjectById.get(reqId);
      const name = reqSub ? getSubjectDisplayName(reqSub, progress) : reqId;
      checks.push({
        label: `${name} (cursada aprobada)`,
        met: hasCursadaOrAcreditada(reqId, progress),
        type: 'cursada',
        subjectIds: [reqId],
      });
    }
  }

  // 3. Opciones ("Una opción entre: A / B / C") con cursada aprobada
  if (correlatives.cursadaOneOf) {
    for (const group of correlatives.cursadaOneOf) {
      const met = group.some((reqId) => hasCursadaOrAcreditada(reqId, progress));
      const names = group
        .map((reqId) => {
          const reqSub = subjectById.get(reqId);
          return reqSub ? getSubjectDisplayName(reqSub, progress) : reqId;
        })
        .join(' / ');
      checks.push({
        label: `Una opción entre: ${names} (cursada aprobada)`,
        met,
        type: 'cursada',
        subjectIds: group,
      });
    }
  }

  // 4. Materias específicas acreditadas (final aprobado)
  if (correlatives.acreditadaAll) {
    for (const reqId of correlatives.acreditadaAll) {
      const reqSub = subjectById.get(reqId);
      const name = reqSub ? getSubjectDisplayName(reqSub, progress) : reqId;
      checks.push({
        label: `${name} (acreditada con final)`,
        met: hasAcreditada(reqId, progress),
        type: 'acreditada',
        subjectIds: [reqId],
      });
    }
  }

  const canTake = checks.every((c) => c.met);
  const userStatus = progress[subject.id]?.status ?? 'sin_cursar';

  let computedStatus: ComputedStatus;
  if (userStatus === 'acreditada') {
    computedStatus = 'acreditada';
  } else if (userStatus === 'cursada_aprobada') {
    computedStatus = 'cursada_aprobada';
  } else {
    computedStatus = canTake ? 'habilitada' : 'bloqueada';
  }

  // Solo Asignaturas admiten condición de Final libre
  const canTakeLibre = subject.formato === 'Asignatura';

  // Calcular qué materias dependen directa o indirectamente (directo) de esta materia
  const unlocksIds = CURRICULUM_SUBJECTS.filter((other) => {
    const c = other.correlatives;
    if (c.cursadaAll?.includes(subject.id)) return true;
    if (c.acreditadaAll?.includes(subject.id)) return true;
    if (c.cursadaOneOf?.some((g) => g.includes(subject.id))) return true;
    if (c.cursadaAllYear?.includes(subject.year) && !subject.isOutOfYear) return true;
    return false;
  }).map((s) => s.id);

  return {
    computedStatus,
    canTake,
    canTakeLibre,
    checks,
    unlocksIds,
  };
}

export interface CareerStats {
  totalSubjects: number;
  acreditadas: number;
  cursadasAprobadas: number;
  habilitadas: number;
  bloqueadas: number;
  completedHours: number;
  totalHours: number;
  percentageBySubjects: number;
  percentageByHours: number;
  partialAverage: number | null;
  gradedCount: number;
}

export function calculateCareerStats(progress: ProgressMap): CareerStats {
  let acreditadas = 0;
  let cursadasAprobadas = 0;
  let habilitadas = 0;
  let bloqueadas = 0;
  let completedHours = 0;
  let gradeSum = 0;
  let gradedCount = 0;

  for (const subject of CURRICULUM_SUBJECTS) {
    const evalResult = evaluateSubject(subject, progress);
    const entry = progress[subject.id];

    switch (evalResult.computedStatus) {
      case 'acreditada':
        acreditadas++;
        completedHours += subject.hours;
        if (typeof entry?.grade === 'number' && !Number.isNaN(entry.grade)) {
          gradeSum += entry.grade;
          gradedCount++;
        }
        break;
      case 'cursada_aprobada':
        cursadasAprobadas++;
        break;
      case 'habilitada':
        habilitadas++;
        break;
      case 'bloqueada':
        bloqueadas++;
        break;
    }
  }

  const totalSubjects = CURRICULUM_SUBJECTS.length;
  return {
    totalSubjects,
    acreditadas,
    cursadasAprobadas,
    habilitadas,
    bloqueadas,
    completedHours,
    totalHours: TOTAL_CAREER_HOURS,
    percentageBySubjects: Math.round((acreditadas / totalSubjects) * 100),
    percentageByHours: Math.round((completedHours / TOTAL_CAREER_HOURS) * 100),
    partialAverage:
      gradedCount > 0 ? Math.round((gradeSum / gradedCount) * 100) / 100 : null,
    gradedCount,
  };
}
