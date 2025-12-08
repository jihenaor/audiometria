import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export type SelectOption = { label: string; value: string };

@Component({
  selector: 'app-select-field',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <label class="field">
      <span class="field__label">
        {{ label }} <span *ngIf="required" aria-hidden="true" class="field__required">*</span>
      </span>
      <select class="field__select" [(ngModel)]="model" (ngModelChange)="modelChange.emit($event)">
        <option *ngFor="let option of options" [value]="option.value">{{ option.label }}</option>
      </select>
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
      .field__select {
        height: 36px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border-200);
        padding: 0 10px;
        font-size: 13px;
        color: var(--text-900);
        background: white;
      }
      .field__select:focus {
        outline: 2px solid var(--brand-300);
        border-color: var(--brand-400);
      }
    `
  ]
})
export class SelectFieldComponent {
  @Input() label = '';
  @Input() required = false;
  @Input() options: SelectOption[] = [];
  @Input() model = '';
  @Output() modelChange = new EventEmitter<string>();
}
