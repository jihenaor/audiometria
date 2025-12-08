import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-field',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <label class="field">
      <span class="field__label">
        {{ label }} <span *ngIf="required" aria-hidden="true" class="field__required">*</span>
      </span>
      <input
        class="field__input"
        [type]="type"
        [placeholder]="placeholder"
        [(ngModel)]="model"
        (ngModelChange)="modelChange.emit($event)"
      />
    </label>
  `,
  styles: [
    `
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 13px;
        color: var(--text-700);
      }
      .field__label {
        font-weight: 700;
      }
      .field__required {
        color: var(--accent-amber);
      }
      .field__input {
        height: 36px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border-200);
        padding: 0 10px;
        font-size: 13px;
        color: var(--text-900);
        background: white;
      }
      .field__input:focus {
        outline: 2px solid var(--brand-300);
        border-color: var(--brand-400);
      }
    `
  ]
})
export class TextFieldComponent {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type: 'text' | 'number' | 'email' | 'date' = 'text';
  @Input() required = false;
  @Input() model = '';
  @Output() modelChange = new EventEmitter<string>();
}
