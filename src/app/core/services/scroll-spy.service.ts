import { Injectable, signal, computed, DestroyRef, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private readonly _activeId = signal<string>('');
  private readonly _scrollProgress = signal<number>(0);
  private observer: IntersectionObserver | null = null;

  readonly activeId = this._activeId.asReadonly();
  readonly scrollProgress = this._scrollProgress.asReadonly();

  readonly progressPercent = computed(() => Math.round(this._scrollProgress() * 100));

  initialize(sectionIds: string[]): void {
    this.cleanup();

    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    this.observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          this._activeId.set(entry.target.id);
        }
      }
    }, options);

    for (const id of sectionIds) {
      const element = this.document.getElementById(id);
      if (element) {
        this.observer.observe(element);
      }
    }

    const scrollHandler = () => this.updateScrollProgress();
    this.document.defaultView?.addEventListener('scroll', scrollHandler, { passive: true });

    this.destroyRef.onDestroy(() => {
      this.cleanup();
      this.document.defaultView?.removeEventListener('scroll', scrollHandler);
    });
  }

  scrollToSection(id: string): void {
    const element = this.document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + (this.document.defaultView?.scrollY ?? 0) - 80;
      this.document.defaultView?.scrollTo({ top, behavior: 'smooth' });
    }
  }

  private updateScrollProgress(): void {
    const win = this.document.defaultView;
    if (!win) return;

    const scrollTop = win.scrollY;
    const docHeight = this.document.documentElement.scrollHeight - win.innerHeight;
    this._scrollProgress.set(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
  }

  private cleanup(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
}
