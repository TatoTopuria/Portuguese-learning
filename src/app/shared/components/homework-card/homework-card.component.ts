import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-homework-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="homework-card" role="region" [attr.aria-label]="'Homework for lesson'">
      <div class="homework-header">
        <div class="homework-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"/>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
        </div>
        <span class="homework-label">Homework</span>
      </div>
      <p class="homework-text" [innerHTML]="content()"></p>
    </div>
  `,
  styles: [`
    .homework-card {
      padding: var(--space-5) var(--space-6);
      background: var(--color-bg-homework);
      border: 1px solid #f3e8d4;
      border-radius: var(--radius-md);
      margin-top: var(--space-5);
    }

    .homework-header {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      margin-bottom: var(--space-3);
    }

    .homework-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: var(--radius-sm);
      background: #fef3c7;
      color: #d97706;
    }

    .homework-label {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: #92400e;
      text-transform: uppercase;
      letter-spacing: var(--letter-spacing-wider);
    }

    .homework-text {
      font-size: var(--font-size-base);
      line-height: var(--line-height-relaxed);
      color: var(--color-text-secondary);

      :host ::ng-deep em {
        font-style: italic;
        color: var(--color-text-primary);
        font-weight: var(--font-weight-medium);
      }
    }
  `]
})
export class HomeworkCardComponent {
  readonly content = input.required<string>();
}
