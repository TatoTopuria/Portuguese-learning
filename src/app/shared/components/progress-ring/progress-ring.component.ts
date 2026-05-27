import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-progress-ring',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="progress-ring" [attr.aria-label]="'Progress: ' + Math.round(progress() * 100) + '%'">
      <svg viewBox="0 0 36 36" class="ring-svg">
        <path
          class="ring-bg"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <path
          class="ring-fill"
          [attr.stroke-dasharray]="dashArray()"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
      </svg>
      <span class="ring-text">{{ Math.round(progress() * 100) }}%</span>
    </div>
  `,
  styles: [`
    .progress-ring {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
    }

    .ring-svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }

    .ring-bg {
      fill: none;
      stroke: var(--color-border-secondary);
      stroke-width: 3;
    }

    .ring-fill {
      fill: none;
      stroke: var(--color-accent-primary);
      stroke-width: 3;
      stroke-linecap: round;
      transition: stroke-dasharray var(--transition-slow);
    }

    .ring-text {
      position: absolute;
      font-size: 9px;
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-tertiary);
    }
  `]
})
export class ProgressRingComponent {
  readonly progress = input<number>(0);
  protected readonly Math = Math;

  dashArray(): string {
    const percent = this.progress() * 100;
    return `${percent}, 100`;
  }
}
