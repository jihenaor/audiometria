import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrimaryButtonComponent } from '../../atoms/primary-button/primary-button.component';

@Component({
  selector: 'app-signature-modal',
  standalone: true,
  imports: [CommonModule, PrimaryButtonComponent],
  template: `
    <div class="overlay" *ngIf="open">
      <div class="dialog">
        <header>
          <h3>Capturar firma</h3>
          <button type="button" class="ghost" (click)="close.emit()">Cerrar</button>
        </header>
        <canvas
          #canvas
          width="500"
          height="220"
          (pointerdown)="startDraw($event)"
          (pointermove)="draw($event)"
          (pointerup)="stopDraw()"
          (pointerleave)="stopDraw()"
        ></canvas>
        <div class="actions">
          <button type="button" class="ghost" (click)="clear()">Limpiar</button>
          <app-primary-button label="Guardar firma" (pressed)="save()" />
        </div>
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
        z-index: 20;
        padding: 16px;
      }
      .dialog {
        background: white;
        border-radius: var(--radius-lg);
        padding: var(--space-4);
        min-width: 560px;
        box-shadow: 0 14px 40px rgba(0, 0, 0, 0.18);
        display: grid;
        gap: var(--space-3);
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      canvas {
        width: 100%;
        border: 1px dashed var(--border-200);
        border-radius: var(--radius-md);
        background: #f9fbff;
        touch-action: none;
      }
      .actions {
        display: flex;
        justify-content: space-between;
        gap: 10px;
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
export class SignatureModalComponent implements AfterViewInit {
  @Input() open = false;
  @Output() close = new EventEmitter<void>();
  @Output() signed = new EventEmitter<string>();

  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx: CanvasRenderingContext2D | null = null;
  private drawing = false;

  ngAfterViewInit() {
    this.ctx = this.canvasRef.nativeElement.getContext('2d');
    if (this.ctx) {
      this.ctx.lineWidth = 2;
      this.ctx.lineCap = 'round';
      this.ctx.strokeStyle = '#111827';
    }
  }

  startDraw(event: PointerEvent) {
    if (!this.ctx) return;
    this.drawing = true;
    const { x, y } = this.toCanvasCoords(event);
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
  }

  draw(event: PointerEvent) {
    if (!this.drawing || !this.ctx) return;
    const { x, y } = this.toCanvasCoords(event);
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
  }

  stopDraw() {
    this.drawing = false;
  }

  clear() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvasRef.nativeElement.width, this.canvasRef.nativeElement.height);
  }

  save() {
    const dataUrl = this.canvasRef.nativeElement.toDataURL('image/png');
    this.signed.emit(dataUrl);
    this.close.emit();
  }

  private toCanvasCoords(event: PointerEvent) {
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }
}
