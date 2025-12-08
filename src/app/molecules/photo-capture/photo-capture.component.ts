import { Component, ElementRef, EventEmitter, Input, OnDestroy, Output, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-photo-capture',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="photo-box">
      <div class="photo" [style.backgroundImage]="photo ? 'url(' + photo + ')' : 'none'">
        <div class="placeholder" *ngIf="!photo">Sin foto</div>
      </div>

      <div class="actions">
        <label class="btn">
          <input type="file" accept="image/*" capture="environment" (change)="onFile($event)" hidden />
          [img] Subir foto
        </label>
        <button type="button" class="btn" (click)="openCamera()">[cam] Abrir camara</button>
        <button type="button" class="ghost" (click)="clear()">[x] Borrar</button>
      </div>

      <div class="overlay" [class.is-open]="cameraOpen()">
        <div class="dialog">
          <header>
            <div class="title">Camara</div>
            <button type="button" class="ghost" (click)="closeCamera()">Cerrar</button>
          </header>
          <video #liveVideo autoplay playsinline muted></video>
          <canvas #snapshotCanvas hidden></canvas>
          <div class="live-actions">
            <button type="button" class="btn" (click)="takeSnapshot()">Capturar</button>
            <button
              type="button"
              class="ghost"
              (click)="toggleCamera()"
            >
              Cambiar a {{ cameraMode === 'environment' ? 'frontal' : 'trasera' }}
            </button>
            <button type="button" class="ghost" (click)="closeCamera()">Cancelar</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .photo-box {
        width: 100%;
        display: grid;
        gap: var(--space-3);
      }
      .photo {
        width: 100%;
        aspect-ratio: 3 / 4;
        border-radius: var(--radius-sm);
        background: linear-gradient(135deg, #d1d5ff, #e4e7ff);
        background-size: cover;
        background-position: center;
        border: 1px dashed var(--border-200);
        display: grid;
        place-items: center;
        overflow: hidden;
      }
      .placeholder {
        color: var(--text-500);
        font-weight: 700;
      }
      .actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .btn,
      .ghost {
        padding: 10px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--brand-400);
        background: white;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        width: 100%;
      }
      .ghost {
        border-color: var(--border-200);
        color: var(--text-700);
      }
      .live-actions {
        display: flex;
        gap: 8px;
      }
      .overlay {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.45);
        display: none;
        place-items: center;
        z-index: 30;
        padding: 16px;
      }
      .overlay.is-open {
        display: grid;
      }
      .dialog {
        background: white;
        border-radius: var(--radius-lg);
        padding: var(--space-4);
        width: min(720px, 100%);
        max-height: 90vh;
        display: grid;
        gap: var(--space-3);
        box-shadow: 0 14px 40px rgba(0, 0, 0, 0.18);
        overflow: auto;
      }
      .dialog video {
        width: 100%;
        border-radius: var(--radius-sm);
        background: black;
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      @media (max-width: 640px) {
        .actions,
        .live-actions {
          flex-direction: column;
        }
        .btn,
        .ghost {
          width: 100%;
        }
        .dialog {
          width: 100%;
          padding: var(--space-3);
        }
      }
    `
  ]
})
export class PhotoCaptureComponent implements OnDestroy {
  @Input() photo: string | null = null;
  @Output() photoChange = new EventEmitter<string | null>();
  @ViewChild('liveVideo') liveVideo?: ElementRef<HTMLVideoElement>;
  @ViewChild('snapshotCanvas') snapshotCanvas?: ElementRef<HTMLCanvasElement>;

  streaming = signal(false);
  cameraOpen = signal(false);
  private stream: MediaStream | null = null;
  cameraMode: 'environment' | 'user' = 'environment';

  async onFile(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.photoChange.emit(reader.result as string);
    reader.readAsDataURL(file);
  }

  clear() {
    this.photoChange.emit(null);
  }

  async openCamera() {
    this.cameraOpen.set(true);
    // wait for overlay contents to be in the DOM before accessing the video ref
    queueMicrotask(() => this.startStream());
  }

  private async startStream(): Promise<void> {
    if (!navigator.mediaDevices?.getUserMedia) return;
    const videoEl = this.liveVideo?.nativeElement;
    if (!videoEl) return;

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: this.cameraMode }
      });
      videoEl.srcObject = this.stream;
      await videoEl.play();
      this.streaming.set(true);
    } catch (err) {
      // try fallback to the opposite camera if the requested one fails
      if (this.cameraMode === 'environment') {
        this.cameraMode = 'user';
        return this.startStream();
      }
      console.error('No se pudo acceder a la camara', err);
      this.streaming.set(false);
      this.cameraOpen.set(false);
    }
  }

  closeCamera() {
    this.cameraOpen.set(false);
    this.stopStream();
  }

  takeSnapshot() {
    if (!this.streaming()) return;
    const videoEl = this.liveVideo?.nativeElement;
    const canvasEl = this.snapshotCanvas?.nativeElement;
    if (!videoEl || !canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;
    canvasEl.width = videoEl.videoWidth;
    canvasEl.height = videoEl.videoHeight;
    ctx.drawImage(videoEl, 0, 0, canvasEl.width, canvasEl.height);
    const dataUrl = canvasEl.toDataURL('image/png');
    this.photoChange.emit(dataUrl);
    this.closeCamera();
  }

  async toggleCamera() {
    this.cameraMode = this.cameraMode === 'environment' ? 'user' : 'environment';
    await this.restartStream();
  }

  private async restartStream() {
    this.stopStream();
    queueMicrotask(() => this.startStream());
  }

  private stopStream() {
    this.streaming.set(false);
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    const videoEl = this.liveVideo?.nativeElement;
    if (videoEl) {
      videoEl.pause();
      videoEl.srcObject = null;
    }
  }

  ngOnDestroy() {
    this.stopStream();
  }
}
