import { Component, EventEmitter, Input, OnDestroy, Output, signal } from '@angular/core';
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
        <button type="button" class="btn" (click)="openCamera(vidCam)">[cam] Abrir camara</button>
        <button type="button" class="ghost" (click)="clear()">[x] Borrar</button>
      </div>

      <video #vidCam hidden playsinline></video>
      <canvas #snapCam hidden></canvas>

      <div class="overlay" *ngIf="cameraOpen()">
        <div class="dialog">
          <header>
            <div class="title">Camara</div>
            <button type="button" class="ghost" (click)="closeCamera()">Cerrar</button>
          </header>
          <video #vid autoplay playsinline></video>
          <canvas #snap hidden></canvas>
          <div class="live-actions">
            <button type="button" class="btn" (click)="takeSnapshot(vid, snap)">Capturar</button>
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
        display: grid;
        place-items: center;
        z-index: 30;
        padding: 16px;
      }
      .dialog {
        background: white;
        border-radius: var(--radius-lg);
        padding: var(--space-4);
        width: min(720px, 100%);
        display: grid;
        gap: var(--space-3);
        box-shadow: 0 14px 40px rgba(0, 0, 0, 0.18);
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
    `
  ]
})
export class PhotoCaptureComponent implements OnDestroy {
  @Input() photo: string | null = null;
  @Output() photoChange = new EventEmitter<string | null>();

  streaming = signal(false);
  cameraOpen = signal(false);
  private stream: MediaStream | null = null;
  private video?: HTMLVideoElement;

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

  async openCamera(videoEl: HTMLVideoElement) {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
      this.video = videoEl;
      this.video.srcObject = this.stream;
      await this.video.play();
      this.streaming.set(true);
      this.cameraOpen.set(true);
    } catch (err) {
      console.error('No se pudo acceder a la camara', err);
      this.streaming.set(false);
      this.cameraOpen.set(false);
    }
  }

  closeCamera() {
    this.streaming.set(false);
    this.cameraOpen.set(false);
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.video) {
      this.video.pause();
      this.video.srcObject = null;
    }
  }

  takeSnapshot(videoEl: HTMLVideoElement, canvasEl: HTMLCanvasElement) {
    if (!this.streaming()) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;
    canvasEl.width = videoEl.videoWidth;
    canvasEl.height = videoEl.videoHeight;
    ctx.drawImage(videoEl, 0, 0, canvasEl.width, canvasEl.height);
    const dataUrl = canvasEl.toDataURL('image/png');
    this.photoChange.emit(dataUrl);
    this.closeCamera();
  }

  ngOnDestroy() {
    this.closeCamera();
  }
}
