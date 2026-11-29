export type CampoFormacion = 'CFG' | 'CFE' | 'CPD' | 'UCO';

export type FormatoMateria =
  | 'Asignatura'
  | 'Taller'
  | 'Seminario'
  | 'Ateneo'
  | 'Práctica Docente'
  | 'A definir';

export type RegimenCursada = 'Anual' | 'Cuatrimestral';

export type AcademicStatus = 'sin_cursar' | 'cursada_aprobada' | 'acreditada';

export type ComputedStatus =
  | 'acreditada' // Verde
  | 'cursada_aprobada' // Azul celeste
  | 'habilitada' // Rojo (sin cursar, cumple correlativas)
  | 'bloqueada'; // Naranja (no cumple correlativas)

export interface SubjectCorrelatives {
  /** Materias que requieren al menos cursada aprobada (o acreditada) */
  cursadaAll?: string[];
  /** Grupos donde basta con tener al menos una de las opciones con cursada aprobada */
  cursadaOneOf?: string[][];
  /** Requiere todas las materias de ciertos años con cursada aprobada */
  cursadaAllYear?: number[];
  /** Materias que requieren estar acreditadas (final aprobado) */
  acreditadaAll?: string[];
}

export interface Subject {
  id: string;
  name: string;
  year: 1 | 2 | 3 | 4;
  /** Indica si es por fuera de año aunque se curse habitualmente en 3° */
  isOutOfYear?: boolean;
  campo: CampoFormacion;
  regimen: RegimenCursada;
  formato: FormatoMateria;
  hours: number;
  correlatives: SubjectCorrelatives;
  /** Para UCO y EOI que el instituto define */
  isCustomizable?: boolean;
  suggestedNames?: string[];
}

export interface SubjectProgress {
  status: AcademicStatus;
  finalLibre?: boolean;
  grade?: number | null;
  customName?: string;
  notes?: string;
}

export type ProgressMap = Record<string, SubjectProgress>;

export interface CorrelativeCheckItem {
  label: string;
  met: boolean;
  type: 'cursada' | 'acreditada';
  subjectIds: string[];
}

export interface SubjectEvaluation {
  computedStatus: ComputedStatus;
  canTake: boolean;
  canTakeLibre: boolean;
  checks: CorrelativeCheckItem[];
  unlocksIds: string[];
}
