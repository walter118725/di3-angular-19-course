import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { User, UserRole, users } from '../../../../../backend';
import { AuthService } from '../../../auth/auth.service';
import HeaderSelector from './header-selector';
import { HasRoleDirective } from '../../../core/hasRole.directive';

@Component({
  selector: 'app-header',
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      padding: 1rem 0;
    }

    .navbar-brand {
      font-weight: 700;
      font-size: 1.5rem;
      color: white !important;
      transition: all 0.3s ease;
    }

    .navbar-brand:hover {
      transform: scale(1.05);
    }

    .navbar-brand i {
      font-size: 1.75rem;
      vertical-align: middle;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    .nav-link {
      color: rgba(255,255,255,0.9) !important;
      font-weight: 600;
      padding: 0.5rem 1rem !important;
      border-radius: 10px;
      transition: all 0.3s ease;
      margin: 0 0.25rem;
    }

    .nav-link:hover {
      background: rgba(255,255,255,0.2);
      color: white !important;
      transform: translateY(-2px);
    }

    .nav-link.active {
      background: rgba(255,255,255,0.25);
      color: white !important;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .nav-link i {
      margin-right: 0.5rem;
    }

    .navbar-toggler {
      border-color: rgba(255,255,255,0.5);
    }

    .navbar-toggler-icon {
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255, 255, 255, 0.9)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
    }

    header > div {
      background: white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      padding: 0.75rem 0;
    }

    @media (max-width: 991px) {
      .navbar-collapse {
        background: rgba(255,255,255,0.1);
        padding: 1rem;
        border-radius: 10px;
        margin-top: 1rem;
      }
    }
  `],
  template: `
    <nav class="navbar navbar-expand-lg">
      <div class="container-fluid">
        <a class="navbar-brand" routerLink="/intranet">
          <i class="bi bi-heart-pulse-fill text-white"></i>
          Veterinaria ATE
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
