import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardComponent } from '../../atoms/card/card.component';
import { TextFieldComponent } from '../../atoms/text-field/text-field.component';
import { PrimaryButtonComponent } from '../../atoms/primary-button/primary-button.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, TextFieldComponent, PrimaryButtonComponent],
  template: `
    <div class="app-shell login-shell">
      <app-card>
        <div class="login">
          <div>
            <div class="eyebrow">Centro de Servicios Especializados</div>
            <h1>Ingreso seguro</h1>
            <p class="subtitle">Autentica para gestionar las fichas audiológicas.</p>
          </div>
          <form (ngSubmit)="submit()" class="form">
            <app-text-field label="Usuario" [(model)]="username" required />
            <app-text-field label="Contraseña" type="password" [(model)]="password" required />
            <app-primary-button label="Entrar" [disabled]="!username || !password" (pressed)="submit()" />
            <p class="hint">Cualquier usuario/contraseña funciona en este ambiente de prueba.</p>
          </form>
        </div>
      </app-card>
    </div>
  `,
  styles: [
    `
      .login-shell {
        max-width: 560px;
      }
      .login {
        display: grid;
        gap: var(--space-4);
      }
      .eyebrow {
        text-transform: uppercase;
        font-weight: 800;
        color: var(--brand-500);
        letter-spacing: 0.6px;
        font-size: 12px;
      }
      h1 {
        margin: 4px 0;
        font-size: 26px;
      }
      .subtitle {
        margin: 0;
        color: var(--text-500);
      }
      .form {
        display: grid;
        gap: var(--space-3);
      }
      .hint {
        margin: 0;
        font-size: 12px;
        color: var(--text-500);
      }
    `
  ]
})
export class LoginPageComponent {
  @Output() login = new EventEmitter<{ username: string; password: string }>();

  username = '';
  password = '';

  submit() {
    this.login.emit({ username: this.username, password: this.password });
  }
}
