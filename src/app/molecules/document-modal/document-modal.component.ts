import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-document-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="overlay" *ngIf="open">
      <div class="dialog">
        <header>
          <div>
            <div class="eyebrow">Documento</div>
            <h3>{{ title }}</h3>
          </div>
          <button type="button" class="ghost" (click)="close.emit()">Cerrar</button>
        </header>
        <pre>{{ content }}</pre>
      </div>
    </div>
  `,
  styles: [
    `
      .overlay {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.45);
        display: grid;
        place-items: center;
        z-index: 50;
        padding: 16px;
      }
      .dialog {
        width: min(960px, 100%);
        background: white;
        border-radius: var(--radius-lg);
        padding: var(--space-4);
        display: grid;
        gap: var(--space-3);
        max-height: 90vh;
        overflow: auto;
        box-shadow: 0 14px 40px rgba(0, 0, 0, 0.18);
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .eyebrow {
        text-transform: uppercase;
        font-weight: 800;
        letter-spacing: 0.5px;
        font-size: 12px;
        color: var(--brand-500);
      }
      pre {
        margin: 0;
        white-space: pre-wrap;
        font-family: 'Courier New', monospace;
        font-size: 13px;
        color: var(--text-900);
        line-height: 1.4;
        background: #f8f9ff;
        border: 1px solid var(--border-200);
        border-radius: var(--radius-sm);
        padding: 12px;
      }
      button.ghost {
        padding: 10px 14px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border-200);
        background: white;
        cursor: pointer;
        font-weight: 700;
      }
    `
  ]
})
export class DocumentModalComponent {
  @Input() open = false;
  @Input() title = '';
  @Input() content = '';
  @Output() close = new EventEmitter<void>();
}
