import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly STORAGE_KEY = 'pt-learning-progress';
  private readonly _completedLessons = signal<Set<string>>(this.loadFromStorage());

  readonly completedLessons = this._completedLessons.asReadonly();
  readonly completedCount = computed(() => this._completedLessons().size);

  toggleLesson(lessonId: string): void {
    const current = new Set(this._completedLessons());
    if (current.has(lessonId)) {
      current.delete(lessonId);
    } else {
      current.add(lessonId);
    }
    this._completedLessons.set(current);
    this.saveToStorage(current);
  }

  isCompleted(lessonId: string): boolean {
    return this._completedLessons().has(lessonId);
  }

  getVolumeProgress(lessonIds: string[]): number {
    const completed = this._completedLessons();
    const count = lessonIds.filter(id => completed.has(id)).length;
    return lessonIds.length > 0 ? count / lessonIds.length : 0;
  }

  private loadFromStorage(): Set<string> {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return new Set(parsed.filter((item): item is string => typeof item === 'string'));
        }
      }
    } catch {
      // Ignore parse errors
    }
    return new Set<string>();
  }

  private saveToStorage(lessons: Set<string>): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify([...lessons]));
    } catch {
      // Ignore write errors
    }
  }
}
