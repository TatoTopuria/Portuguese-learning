import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Resource } from '@app/models/lesson.model';

@Component({
  selector: 'app-resource-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [href]="resource().url"
      target="_blank"
      rel="noopener noreferrer"
      class="resource-card"
      [attr.aria-label]="'Open resource: ' + resource().title"
    >
      <div class="resource-icon" [attr.data-type]="resource().type">
        @switch (resource().type) {
          @case ('video') {
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
          }
          @case ('course') {
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5"/>
            </svg>
          }
          @default {
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
            </svg>
          }
        }
      </div>
      <div class="resource-content">
        <span class="resource-title">{{ resource().title }}</span>
        <span class="resource-type">{{ resource().type }}</span>
      </div>
      <div class="resource-external">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
          <polyline points="15 3 21 3 21 9"/>
          <line x1="10" y1="14" x2="21" y2="3"/>
        </svg>
      </div>
    </a>
  `,
  styles: [`
    .resource-card {
      display: flex;
      align-items: center;
      gap: var(--space-4);
      padding: var(--space-4) var(--space-5);
      background: var(--color-bg-resource);
      border: 1px solid var(--color-border-secondary);
      border-radius: var(--radius-md);
      text-decoration: none;
      transition: all var(--transition-smooth);
      cursor: pointer;

      &:hover {
        background: var(--color-bg-card-hover);
        border-color: var(--color-border-accent);
        box-shadow: var(--shadow-sm);
        transform: translateY(-1px);

        .resource-external {
          opacity: 1;
          transform: translateX(0);
        }

        .resource-icon {
          transform: scale(1.05);
        }
      }

      &:focus-visible {
        outline: 2px solid var(--color-border-focus);
        outline-offset: 2px;
      }
    }

    .resource-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      background: var(--color-accent-primary-subtle);
      color: var(--color-accent-primary);
      flex-shrink: 0;
      transition: transform var(--transition-smooth);

      &[data-type="video"] {
        background: #fef3c7;
        color: #d97706;
      }

      &[data-type="course"] {
        background: #d1fae5;
        color: #059669;
      }
    }

    .resource-content {
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
      flex: 1;
      min-width: 0;
    }

    .resource-title {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      color: var(--color-text-primary);
      line-height: var(--line-height-snug);
    }

    .resource-type {
      font-size: var(--font-size-xs);
      color: var(--color-text-muted);
      text-transform: capitalize;
    }

    .resource-external {
      color: var(--color-text-muted);
      opacity: 0;
      transform: translateX(-4px);
      transition: all var(--transition-smooth);
      flex-shrink: 0;
    }
  `]
})
export class ResourceCardComponent {
  readonly resource = input.required<Resource>();
}
