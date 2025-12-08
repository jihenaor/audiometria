import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-icon-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="icon-btn" type="button" (click)="pressed.emit()">
      <span class="icon-btn__icon" aria-hidden="true">{{ icon }}</span>
      <span class="icon-btn__label">{{ label }}</span>
    </button>
  `,
  styles: [
    `
      .icon-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        border: 1px solid var(--border-200);
        border-radius: var(--radius-sm);
        background: white;
        color: var(--text-900);
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 2px 6px rgba(17, 23, 41, 0.08);
      }
      .icon-btn__icon {
        width: 20px;
        height: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: var(--bg-10);
        border-radius: 6px;
        font-size: 12px;
      }
      .icon-btn:active {
        transform: translateY(1px);
      }
    `
  ]
})
export class IconButtonComponent {
  @Input() label = '';
  @Input() icon = '⬤';
  @Output() pressed = new EventEmitter<void>();
}
