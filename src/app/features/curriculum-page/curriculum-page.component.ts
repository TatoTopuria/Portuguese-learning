import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { ScrollSpyService } from '@app/core/services/scroll-spy.service';
import { CURRICULUM_DATA } from '@app/data/curriculum.data';
import { SidebarComponent } from '@app/features/sidebar/sidebar.component';
import { MobileHeaderComponent } from '@app/features/mobile-header/mobile-header.component';
import { VolumeSectionComponent } from '@app/features/volume-section/volume-section.component';
import { ProgressService } from '@app/core/services/progress.service';

@Component({
  selector: 'app-curriculum-page',
  standalone: true,
  imports: [SidebarComponent, MobileHeaderComponent, VolumeSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-mobile-header />
    <app-sidebar />

    <main class="main-content" role="main" aria-label="Curriculum content">
      <div class="main-content__hero">
        <div class="main-content__hero-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          <span>Complete Learning Path</span>
        </div>
        <h1 class="main-content__title">{{ curriculum.title }}</h1>
        <p class="main-content__subtitle">
          A comprehensive 20-lesson curriculum taking you from absolute beginner to conversational Portuguese.
          Master phonetics, grammar, tenses, and practical conversation skills.
        </p>
        <div class="main-content__stats">
          <div class="stat">
            <span class="stat__value">20</span>
            <span class="stat__label">Lessons</span>
          </div>
          <div class="stat__divider"></div>
          <div class="stat">
            <span class="stat__value">4</span>
            <span class="stat__label">Volumes</span>
          </div>
          <div class="stat__divider"></div>
          <div class="stat">
            <span class="stat__value">{{ progressService.completedCount() }}</span>
            <span class="stat__label">Completed</span>
          </div>
        </div>
      </div>

      <div class="main-content__body">
        @for (volume of curriculum.volumes; track volume.id) {
          <app-volume-section [volume]="volume" />
        }
      </div>
    </main>
  `,
  styles: [`
    .main-content {
      margin-left: 0;
      padding-top: var(--header-height);
      min-height: 100vh;

      @media (min-width: 1024px) {
        margin-left: var(--sidebar-width);
        padding-top: 0;
      }
    }

    .main-content__hero {
      padding: var(--space-16) var(--space-6) var(--space-12);
      border-bottom: 1px solid var(--color-border-secondary);
      max-width: var(--content-wide-max-width);
      margin: 0 auto;

      @media (min-width: 768px) {
        padding: var(--space-20) var(--space-10) var(--space-16);
      }
    }

    .main-content__hero-badge {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-2) var(--space-4);
      background: var(--color-bg-accent-subtle);
      color: var(--color-accent-primary);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semibold);
      border-radius: var(--radius-full);
      margin-bottom: var(--space-6);
    }

    .main-content__title {
      font-size: var(--font-size-3xl);
      font-weight: var(--font-weight-extrabold);
      color: var(--color-text-primary);
      letter-spacing: var(--letter-spacing-tight);
      line-height: var(--line-height-tight);
      margin-bottom: var(--space-4);

      @media (min-width: 768px) {
        font-size: var(--font-size-4xl);
      }

      @media (min-width: 1024px) {
        font-size: var(--font-size-display);
      }
    }

    .main-content__subtitle {
      font-size: var(--font-size-lg);
      color: var(--color-text-tertiary);
      line-height: var(--line-height-relaxed);
      max-width: 56ch;
      margin-bottom: var(--space-8);
    }

    .main-content__stats {
      display: flex;
      align-items: center;
      gap: var(--space-6);
    }

    .stat {
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
    }

    .stat__value {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
    }

    .stat__label {
      font-size: var(--font-size-xs);
      color: var(--color-text-muted);
      text-transform: uppercase;
      letter-spacing: var(--letter-spacing-wider);
    }

    .stat__divider {
      width: 1px;
      height: 40px;
      background: var(--color-border-primary);
    }

    .main-content__body {
      padding: var(--space-10) var(--space-6);
      max-width: var(--content-wide-max-width);
      margin: 0 auto;

      @media (min-width: 768px) {
        padding: var(--space-12) var(--space-10);
      }
    }
  `]
})
export class CurriculumPageComponent implements OnInit {
  private readonly scrollSpy = inject(ScrollSpyService);
  protected readonly progressService = inject(ProgressService);
  protected readonly curriculum = CURRICULUM_DATA;

  ngOnInit(): void {
    const allLessonIds = this.curriculum.volumes.flatMap(v => v.lessons.map(l => l.id));
    this.scrollSpy.initialize(allLessonIds);
  }
}
