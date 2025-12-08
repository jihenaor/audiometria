import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="primary-btn" type="button" [disabled]="disabled" (click)="pressed.emit()">
      <span>{{ label }}</span>
    </button>
  `,
  styles: [
    `
      .primary-btn {
        padding: 12px 18px;
        border-radius: var(--radius-sm);
        border: none;
        background: linear-gradient(135deg, var(--brand-500), var(--brand-300));
        color: white;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 6px 16px rgba(107, 91, 255, 0.3);
        transition: transform 0.05s ease;
      }
      .primary-btn:active {
        transform: translateY(1px);
      }
      .primary-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        box-shadow: none;
      }
    `
  ]
})
export class PrimaryButtonComponent {
  @Input() label = 'Aceptar';
  @Input() disabled = false;
  @Output() pressed = new EventEmitter<void>();
}
