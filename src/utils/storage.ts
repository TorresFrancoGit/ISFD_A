import { ProgressMap } from '../types/curriculum';

const STORAGE_KEY = 'isfd_biologia_2022_progress_v1';
const THEME_KEY = 'isfd_biologia_2022_theme_v1';

export function loadDarkMode(): boolean {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved !== null) return saved === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  } catch {
    return false;
  }
}

export function saveDarkMode(isDark: boolean): void {
  try {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  } catch {
    // ignore
  }
}

export function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed === 'object' && parsed !== null) {
      return parsed as ProgressMap;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveProgress(progress: ProgressMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Error al guardar en localStorage:', err);
  }
}

export function exportProgressJson(progress: ProgressMap): void {
  const payload = {
    app: 'profesorado-biologia-dc2022',
    exportedAt: new Date().toISOString(),
    progress,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `avance-biologia-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseImportedProgress(jsonText: string): ProgressMap {
  const parsed = JSON.parse(jsonText);
  if (parsed && typeof parsed === 'object') {
    if (
      'progress' in parsed &&
      typeof parsed.progress === 'object' &&
      parsed.progress !== null
    ) {
      return parsed.progress as ProgressMap;
    }
    return parsed as ProgressMap;
  }
  throw new Error('Formato de archivo JSON inválido.');
}
