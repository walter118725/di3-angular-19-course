import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { User, UserRole, users } from '../../../../../backend';
import { AuthService } from '../../../auth/auth.service';
import HeaderSelector from './header-selector';
import { HasRoleDirective } from '../../../core/hasRole.directive';

@Component({
  selector: 'app-header',
  template: `
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid">
        <a class="navbar-brand" routerLink="/intranet">
          <i class="bi bi-heart-pulse-fill text-danger"></i>
          Clínica Veterinaria
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a
                class="nav-link"
                [routerLinkActiveOptions]="{ exact: true }"
                routerLinkActive="active"
                routerLink="/intranet"
              >
                <i class="bi bi-speedometer2"></i> Dashboard
              </a>
            </li>
            <li class="nav-item">
              <a
                class="nav-link"
                routerLinkActive="active"
                routerLink="/intranet/pets"
              >
                <i class="bi bi-heart"></i> Mascotas
              </a>
            </li>
            <li class="nav-item">
              <a
                class="nav-link"
                routerLinkActive="active"
                routerLink="/intranet/appointments"
              >
                <i class="bi bi-calendar-check"></i> Citas
              </a>
            </li>
            <li class="nav-item" *hasRole="['vet-staff', 'admin']">
              <a
                class="nav-link"
                routerLinkActive="active"
                routerLink="/intranet/pets/register"
              >
                <i class="bi bi-plus-circle"></i> Nueva Mascota
              </a>
            </li>
            <li class="nav-item" *hasRole="['admin']">
              <a
                class="nav-link"
                routerLinkActive="active"
                routerLink="/intranet/admin"
              >
                <i class="bi bi-gear"></i> Admin
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <header>
      <div>
        <app-header-selector
          (logout)="logout()"
          (userChanged)="selectedUser($event)"
          [currentUser]="currentUser()"
          [users]="users()"
        />
      </div>
    </header>
  `,
  imports: [RouterLink, HeaderSelector, RouterLinkActive, HasRoleDirective],
})
export default class Header {
  private _authService = inject(AuthService);

  currentUser = toSignal(this._authService.currentUser$);

  users = signal(users);

  logout() {
    this._authService.logout();
  }

  selectedUser(user: User) {
    this._authService.login(user.email).subscribe();
  }

  hasRole(roles: UserRole[]) {
    return this.currentUser()?.roles.some((role) => roles.includes(role));
  }
}
