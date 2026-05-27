import { Component, ChangeDetectionStrategy, input, inject } from '@angular/core';
import { Lesson } from '@app/models/lesson.model';
import { ResourceCardComponent } from '@app/shared/components/resource-card/resource-card.component';
import { HomeworkCardComponent } from '@app/shared/components/homework-card/homework-card.component';
import { ProgressService } from '@app/core/services/progress.service';
import { fadeInUp } from '@app/shared/animations/fade.animations';

@Component({
  selector: 'app-lesson-card',
  standalone: true,
  imports: [ResourceCardComponent, HomeworkCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [fadeInUp],
  template: `
    <article
      class="lesson"
      [id]="lesson().id"
      [attr.aria-labelledby]="'heading-' + lesson().id"
      role="article"
    >
      <header class="lesson__header">
        <div class="lesson__meta">
          <span class="lesson__number">Lesson {{ lesson().number }}</span>
          <button
            class="lesson__complete-btn"
            [class.lesson__complete-btn--done]="progressService.isCompleted(lesson().id)"
            (click)="progressService.toggleLesson(lesson().id)"
            [attr.aria-label]="progressService.isCompleted(lesson().id) ? 'Mark as incomplete' : 'Mark as complete'"
          >
            @if (progressService.isCompleted(lesson().id)) {
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>Completed</span>
            } @else {
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
              </svg>
              <span>Mark complete</span>
            }
          </button>
        </div>
        <h3 [id]="'heading-' + lesson().id" class="lesson__title">
          {{ lesson().title }}
        </h3>
      </header>

      <section class="lesson__theory" aria-label="Core Theory">
        <div class="lesson__theory-label">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
          <span>Core Theory</span>
        </div>
        <div class="lesson__theory-content" [innerHTML]="lesson().theory"></div>
      </section>

      @if (lesson().resources.length > 0) {
        <section class="lesson__resources" aria-label="Resources">
          <h4 class="lesson__section-label">Resources</h4>
          <div class="lesson__resources-grid">
            @for (resource of lesson().resources; track resource.url) {
              <app-resource-card [resource]="resource" />
            }
          </div>
        </section>
      }

      <app-homework-card [content]="lesson().homework" />
    </article>
  `,
  styles: [`
    .lesson {
      padding: var(--space-10) 0;
      border-bottom: 1px solid var(--color-border-secondary);
      scroll-margin-top: 80px;

      &:last-child {
        border-bottom: none;
      }
    }

    .lesson__header {
      margin-bottom: var(--space-6);
    }

    .lesson__meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--space-3);
    }

    .lesson__number {
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semibold);
      color: var(--color-accent-primary);
      text-transform: uppercase;
      letter-spacing: var(--letter-spacing-wider);
    }

    .lesson__complete-btn {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-2) var(--space-3);
      border-radius: var(--radius-full);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-medium);
      color: var(--color-text-muted);
      background: var(--color-bg-tertiary);
      border: 1px solid var(--color-border-secondary);
      transition: all var(--transition-smooth);

      &:hover {
        border-color: var(--color-border-primary);
        color: var(--color-text-secondary);
        background: var(--color-bg-secondary);
      }

      &--done {
        background: #d1fae5;
        border-color: #a7f3d0;
        color: #065f46;

        &:hover {
          background: #a7f3d0;
          border-color: #6ee7b7;
          color: #064e3b;
        }
      }

      &:focus-visible {
        outline: 2px solid var(--color-border-focus);
        outline-offset: 2px;
      }
    }

    .lesson__title {
      font-size: var(--font-size-2xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-text-primary);
      letter-spacing: var(--letter-spacing-tight);
      line-height: var(--line-height-snug);
    }

    .lesson__theory {
      margin-bottom: var(--space-6);
    }

    .lesson__theory-label {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      color: var(--color-text-tertiary);
      margin-bottom: var(--space-3);
    }

    .lesson__theory-content {
      font-size: var(--font-size-base);
      line-height: var(--line-height-loose);
      color: var(--color-text-secondary);
      max-width: 65ch;

      :host ::ng-deep em {
        font-style: italic;
        color: var(--color-text-primary);
        font-weight: var(--font-weight-medium);
        background: var(--color-bg-accent-subtle);
        padding: 1px 4px;
        border-radius: 3px;
      }

      :host ::ng-deep br {
        margin-bottom: var(--space-2);
      }
    }

    .lesson__resources {
      margin-bottom: var(--space-4);
    }

    .lesson__section-label {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-tertiary);
      text-transform: uppercase;
      letter-spacing: var(--letter-spacing-wider);
      margin-bottom: var(--space-3);
    }

    .lesson__resources-grid {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }
  `]
})
export class LessonCardComponent {
  readonly lesson = input.required<Lesson>();
  protected readonly progressService = inject(ProgressService);
}
