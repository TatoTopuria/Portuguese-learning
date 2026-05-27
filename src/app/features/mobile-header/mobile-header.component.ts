import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { SidebarService } from '@app/core/services/sidebar.service';
import { ScrollSpyService } from '@app/core/services/scroll-spy.service';

@Component({
  selector: 'app-mobile-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="mobile-header" role="banner">
      <button
        class="mobile-header__menu"
        (click)="sidebarService.toggle()"
        aria-label="Toggle navigation menu"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
      <span class="mobile-header__title">Português</span>
      <div class="mobile-header__progress">
        <span class="mobile-header__progress-text">{{ scrollSpy.progressPercent() }}%</span>
      </div>
      <div class="mobile-header__progress-bar">
        <div
          class="mobile-header__progress-fill"
          [style.width.%]="scrollSpy.progressPercent()"
        ></div>
      </div>
    </header>
  `,
  styles: [`
    .mobile-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: var(--header-height);
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: 0 var(--space-4);
      background: rgba(250, 249, 247, 0.85);
      backdrop-filter: blur(12px) saturate(180%);
      -webkit-backdrop-filter: blur(12px) saturate(180%);
      border-bottom: 1px solid var(--color-border-secondary);
      z-index: var(--z-header);

      @media (min-width: 1024px) {
        display: none;
      }
    }

    .mobile-header__menu {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      color: var(--color-text-secondary);
      transition: all var(--transition-fast);

      &:hover {
        background: var(--color-bg-tertiary);
        color: var(--color-text-primary);
      }

      &:focus-visible {
        outline: 2px solid var(--color-border-focus);
        outline-offset: 2px;
      }
    }

    .mobile-header__title {
      font-size: var(--font-size-md);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-primary);
      flex: 1;
    }

    .mobile-header__progress {
      display: flex;
      align-items: center;
    }

    .mobile-header__progress-text {
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-medium);
      color: var(--color-text-muted);
    }

    .mobile-header__progress-bar {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--color-border-secondary);
    }

    .mobile-header__progress-fill {
      height: 100%;
      background: var(--color-accent-primary);
      transition: width var(--transition-smooth);
    }
  `]
})
export class MobileHeaderComponent {
  protected readonly sidebarService = inject(SidebarService);
  protected readonly scrollSpy = inject(ScrollSpyService);
}
