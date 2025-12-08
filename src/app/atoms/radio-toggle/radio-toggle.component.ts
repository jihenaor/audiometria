import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-radio-toggle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="radio-toggle">
      <span class="radio-toggle__label">{{ label }}</span>
      <div class="radio-toggle__options">
        <label class="radio-toggle__option">
          <input
            type="radio"
            [name]="name"
            [checked]="value === true"
            (change)="onChange(true)"
          />
          <span>Sí</span>
        </label>
        <label class="radio-toggle__option">
          <input
            type="radio"
            [name]="name"
            [checked]="value === false"
            (change)="onChange(false)"
          />
          <span>No</span>
        </label>
      </div>
    </div>
  `,
  styles: [
    `
      .radio-toggle {
        display: flex;
        align-items: center;
        gap: var(--space-3);
        font-size: 13px;
      }
      .radio-toggle__label {
        min-width: 160px;
        color: var(--text-700);
        font-weight: 600;
      }
      .radio-toggle__options {
        display: inline-flex;
        gap: var(--space-3);
        color: var(--text-900);
      }
      .radio-toggle__option {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
      }
      input[type='radio'] {
        accent-color: var(--brand-500);
      }
    `
  ]
})
export class RadioToggleComponent {
  @Input() label = '';
  @Input() value: boolean | null = null;
  @Input() name = '';
  @Output() valueChange = new EventEmitter<boolean>();

  onChange(val: boolean) {
    this.valueChange.emit(val);
  }
}
