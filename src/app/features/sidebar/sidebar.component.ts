import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { ScrollSpyService } from '@app/core/services/scroll-spy.service';
import { ProgressService } from '@app/core/services/progress.service';
import { SidebarService } from '@app/core/services/sidebar.service';
import { CURRICULUM_DATA } from '@app/data/curriculum.data';
import { ProgressRingComponent } from '@app/shared/components/progress-ring/progress-ring.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [ProgressRingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside
      class="sidebar"
      [class.sidebar--open]="sidebarService.isOpen()"
      role="navigation"
      aria-label="Lesson navigation"
    >
      <div class="sidebar__header">
        <div class="sidebar__brand">
          <div class="sidebar__logo">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
          </div>
          <span class="sidebar__title">Português</span>
        </div>
        <button
          class="sidebar__close"
          (click)="sidebarService.close()"
          aria-label="Close navigation"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <div class="sidebar__progress">
        <div class="sidebar__progress-bar">
          <div class="sidebar__progress-fill" [style.width.%]="overallProgress()"></div>
        </div>
        <span class="sidebar__progress-text">{{ progressService.completedCount() }}/20 completed</span>
      </div>

      <nav class="sidebar__nav">
        @for (volume of curriculum.volumes; track volume.id) {
          <div class="sidebar__volume">
            <div class="sidebar__volume-header">
              <span class="sidebar__volume-label">Vol. {{ volume.number }}</span>
              <span class="sidebar__volume-title">{{ volume.title }}</span>
              <app-progress-ring [progress]="getVolumeProgress(volume.id)" />
            </div>
            <ul class="sidebar__lessons" role="list">
              @for (lesson of volume.lessons; track lesson.id) {
                <li>
                  <button
                    class="sidebar__lesson-link"
                    [class.sidebar__lesson-link--active]="scrollSpy.activeId() === lesson.id"
                    [class.sidebar__lesson-link--completed]="progressService.isCompleted(lesson.id)"
                    (click)="navigateToLesson(lesson.id)"
                    [attr.aria-current]="scrollSpy.activeId() === lesson.id ? 'true' : null"
                  >
                    <span class="sidebar__lesson-number">{{ lesson.number }}</span>
                    <span class="sidebar__lesson-title">{{ lesson.title }}</span>
                  </button>
                </li>
              }
            </ul>
          </div>
        }
      </nav>
    </aside>

    @if (sidebarService.isOpen()) {
      <div
        class="sidebar-overlay"
        (click)="sidebarService.close()"
        aria-hidden="true"
      ></div>
    }
  `,
  styles: [`
    .sidebar {
      position: fixed;
      top: 0;
      left: 0;
      width: var(--sidebar-width);
      height: 100vh;
      background: var(--color-bg-sidebar);
      border-right: 1px solid var(--color-border-secondary);
      overflow-y: auto;
      overflow-x: hidden;
      z-index: var(--z-sidebar);
      display: flex;
      flex-direction: column;
      transition: transform var(--transition-smooth);

      @media (max-width: 1023px) {
        transform: translateX(-100%);

        &--open {
          transform: translateX(0);
          box-shadow: var(--shadow-xl);
        }
      }
    }

    .sidebar-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(2px);
      z-index: calc(var(--z-sidebar) - 1);

      @media (min-width: 1024px) {
        display: none;
      }
    }

    .sidebar__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-5) var(--space-5) var(--space-4);
      border-bottom: 1px solid var(--color-border-secondary);
      flex-shrink: 0;
    }

    .sidebar__brand {
      display: flex;
      align-items: center;
      gap: var(--space-3);
    }

    .sidebar__logo {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: var(--radius-sm);
      background: var(--color-accent-primary);
      color: white;
    }

    .sidebar__title {
      font-size: var(--font-size-md);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-primary);
      letter-spacing: var(--letter-spacing-tight);
    }

    .sidebar__close {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: var(--radius-sm);
      color: var(--color-text-tertiary);
      transition: all var(--transition-fast);

      &:hover {
        background: var(--color-bg-tertiary);
        color: var(--color-text-primary);
      }

      @media (min-width: 1024px) {
        display: none;
      }
    }

    .sidebar__progress {
      padding: var(--space-4) var(--space-5);
      border-bottom: 1px solid var(--color-border-secondary);
      flex-shrink: 0;
    }

    .sidebar__progress-bar {
      height: 4px;
      background: var(--color-border-secondary);
      border-radius: var(--radius-full);
      overflow: hidden;
      margin-bottom: var(--space-2);
    }

    .sidebar__progress-fill {
      height: 100%;
      background: var(--color-accent-primary);
      border-radius: var(--radius-full);
      transition: width var(--transition-slow);
    }

    .sidebar__progress-text {
      font-size: var(--font-size-xs);
      color: var(--color-text-muted);
    }

    .sidebar__nav {
      flex: 1;
      overflow-y: auto;
      padding: var(--space-4) 0;
    }

    .sidebar__volume {
      margin-bottom: var(--space-4);
    }

    .sidebar__volume-header {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-2) var(--space-5);
      margin-bottom: var(--space-2);
    }

    .sidebar__volume-label {
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semibold);
      color: var(--color-accent-primary);
      text-transform: uppercase;
      letter-spacing: var(--letter-spacing-wider);
    }

    .sidebar__volume-title {
      font-size: var(--font-size-xs);
      color: var(--color-text-muted);
      flex: 1;
    }

    .sidebar__lessons {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .sidebar__lesson-link {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      width: 100%;
      padding: var(--space-2) var(--space-5);
      text-align: left;
      border-radius: 0;
      transition: all var(--transition-fast);
      border-left: 2px solid transparent;

      &:hover {
        background: var(--color-bg-tertiary);
      }

      &--active {
        background: var(--color-bg-accent-subtle);
        border-left-color: var(--color-accent-primary);

        .sidebar__lesson-number {
          background: var(--color-accent-primary);
          color: white;
        }

        .sidebar__lesson-title {
          color: var(--color-accent-primary);
          font-weight: var(--font-weight-medium);
        }
      }

      &--completed {
        .sidebar__lesson-number {
          background: var(--color-accent-success);
          color: white;
        }
      }

      &:focus-visible {
        outline: 2px solid var(--color-border-focus);
        outline-offset: -2px;
      }
    }

    .sidebar__lesson-number {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 22px;
      border-radius: var(--radius-full);
      background: var(--color-bg-tertiary);
      font-size: 10px;
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-tertiary);
      flex-shrink: 0;
      transition: all var(--transition-fast);
    }

    .sidebar__lesson-title {
      font-size: var(--font-size-sm);
      color: var(--color-text-secondary);
      line-height: var(--line-height-snug);
      transition: color var(--transition-fast);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `]
})
export class SidebarComponent {
  protected readonly scrollSpy = inject(ScrollSpyService);
  protected readonly progressService = inject(ProgressService);
  protected readonly sidebarService = inject(SidebarService);
  protected readonly curriculum = CURRICULUM_DATA;

  private readonly volumeProgressMap = computed(() => {
    const map = new Map<string, number>();
    for (const volume of this.curriculum.volumes) {
      const ids = volume.lessons.map(l => l.id);
      map.set(volume.id, this.progressService.getVolumeProgress(ids));
    }
    return map;
  });

  protected readonly overallProgress = computed(() => {
    return (this.progressService.completedCount() / 20) * 100;
  });

  getVolumeProgress(volumeId: string): number {
    return this.volumeProgressMap().get(volumeId) ?? 0;
  }

  navigateToLesson(lessonId: string): void {
    this.scrollSpy.scrollToSection(lessonId);
    this.sidebarService.close();
  }
}
