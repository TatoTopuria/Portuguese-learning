import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Volume } from '@app/models/lesson.model';
import { LessonCardComponent } from '@app/features/lesson-viewer/lesson-card.component';

@Component({
  selector: 'app-volume-section',
  standalone: true,
  imports: [LessonCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="volume" [attr.aria-labelledby]="'vol-heading-' + volume().id">
      <header class="volume__header">
        <div class="volume__badge">Volume {{ volume().number }}</div>
        <h2 [id]="'vol-heading-' + volume().id" class="volume__title">
          {{ volume().title }}
        </h2>
        <p class="volume__subtitle">{{ volume().lessons.length }} lessons</p>
      </header>
      <div class="volume__lessons">
        @for (lesson of volume().lessons; track lesson.id) {
          <app-lesson-card [lesson]="lesson" />
        }
      </div>
    </section>
  `,
  styles: [`
    .volume {
      margin-bottom: var(--space-16);
    }

    .volume__header {
      margin-bottom: var(--space-4);
      padding-bottom: var(--space-6);
      border-bottom: 2px solid var(--color-border-primary);
    }

    .volume__badge {
      display: inline-flex;
      align-items: center;
      padding: var(--space-1) var(--space-3);
      background: var(--color-accent-primary-subtle);
      color: var(--color-accent-primary);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semibold);
      text-transform: uppercase;
      letter-spacing: var(--letter-spacing-wider);
      border-radius: var(--radius-full);
      margin-bottom: var(--space-3);
    }

    .volume__title {
      font-size: var(--font-size-3xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      letter-spacing: var(--letter-spacing-tight);
      margin-bottom: var(--space-2);
    }

    .volume__subtitle {
      font-size: var(--font-size-sm);
      color: var(--color-text-muted);
    }

    .volume__lessons {
      display: flex;
      flex-direction: column;
    }
  `]
})
export class VolumeSectionComponent {
  readonly volume = input.required<Volume>();
}
