import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PetsService } from '../../../../core/services/pets.service';
import { OwnersService } from '../../../../core/services/owners.service';
import { Pet } from '../../../../interfaces/pet.interface';
import { Owner } from '../../../../interfaces/owner.interface';
import { PetTypePipe } from '../../../../shared/pipes/pet-type.pipe';
import { PetAgePipe } from '../../../../shared/pipes/pet-age.pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pets-list',
  imports: [CommonModule, RouterLink, PetTypePipe, PetAgePipe, FormsModule],
  template: `
    <div class="container-fluid py-4">
      <!-- Header Section -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div>
              <h2 class="gradient-text mb-1">
                <i class="bi bi-heart-fill"></i> Gestión de Mascotas
              </h2>
              <p class="text-muted mb-0">Administra el registro de todas las mascotas</p>
            </div>
            <a routerLink="/intranet/pets/register" class="btn btn-primary btn-lg shadow-hover">
              <i class="bi bi-plus-circle"></i> Registrar Nueva Mascota
            </a>
          </div>
        </div>
      </div>

      <!-- Search Section -->
      <div class="row mb-4">
        <div class="col-lg-6">
          <div class="search-box">
            <i class="bi bi-search search-icon"></i>
            <input
              type="text"
              class="form-control form-control-lg ps-5"
              placeholder="Buscar por nombre, raza o tipo de mascota..."
              [(ngModel)]="searchQuery"
              (input)="onSearch()"
            />
            @if (searchQuery) {
              <button class="clear-search" (click)="searchQuery = ''; onSearch()">
                <i class="bi bi-x-circle-fill"></i>
              </button>
            }
          </div>
        </div>
        <div class="col-lg-6">
          <div class="stats-summary d-flex gap-3 align-items-center h-100">
            <div class="stat-badge">
              <i class="bi bi-heart-pulse-fill text-primary"></i>
              <strong>{{ filteredPets.length }}</strong> mascotas
            </div>
          </div>
        </div>
      </div>

      <!-- Table Section -->
      <div class="row">
        <div class="col-12">
          <div class="card shadow">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="bi bi-table"></i> Lista de Mascotas
              </h5>
            </div>
            <div class="card-body p-0">
              <div class="table-responsive">
                <table class="table table-hover mb-0">
                  <thead>
                    <tr>
                      <th><i class="bi bi-tag"></i> Nombre</th>
                      <th><i class="bi bi-paw"></i> Tipo</th>
                      <th><i class="bi bi-card-text"></i> Raza</th>
                      <th><i class="bi bi-calendar-event"></i> Edad</th>
                      <th><i class="bi bi-speedometer2"></i> Peso</th>
                      <th><i class="bi bi-person"></i> Dueño</th>
                      <th class="text-center"><i class="bi bi-gear"></i> Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    @if (loading) {
                      <tr>
                        <td colspan="7" class="text-center py-5">
                          <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
                            <span class="visually-hidden">Cargando...</span>
                          </div>
                          <p class="text-muted mt-3 mb-0">Cargando mascotas...</p>
                        </td>
                      </tr>
                    } @else if (filteredPets.length === 0) {
                      <tr>
                        <td colspan="7" class="text-center py-5">
                          <div class="empty-state">
                            <i class="bi bi-search"></i>
                            <p class="mt-3">No se encontraron mascotas</p>
                            @if (searchQuery) {
                              <button class="btn btn-sm btn-outline-primary" (click)="searchQuery = ''; onSearch()">
                                Limpiar búsqueda
                              </button>
                            }
                          </div>
                        </td>
                      </tr>
                    } @else {
                      @for (pet of filteredPets; track pet.id) {
                        <tr class="pet-row">
                          <td>
                            <div class="pet-name-cell">
                              <i class="bi bi-circle-fill pet-indicator" [class.text-primary]="pet.gender === 'male'" [class.text-danger]="pet.gender === 'female'"></i>
                              <div>
                                <strong class="d-block">{{ pet.name }}</strong>
                                <small class="text-muted">{{ pet.gender === 'male' ? '♂ Macho' : '♀ Hembra' }}</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span class="badge bg-primary-subtle text-primary">
                              {{ pet.type | petType }}
                            </span>
                          </td>
                          <td>{{ pet.breed }}</td>
                          <td>{{ pet.birthDate | petAge }}</td>
                          <td><strong>{{ pet.weight }}</strong> kg</td>
                          <td>
                            @if (getOwner(pet.ownerId); as owner) {
                              <div>
                                <strong class="d-block">{{ owner.firstName }} {{ owner.lastName }}</strong>
                                <small class="text-muted">
                                  <i class="bi bi-telephone"></i> {{ owner.phone }}
                                </small>
                              </div>
                            }
                          </td>
                          <td>
                            <div class="btn-group action-buttons" role="group">
                              <a [routerLink]="['/intranet/pets', pet.id]"
                                 class="btn btn-sm btn-outline-primary"
                                 title="Ver detalles">
                                <i class="bi bi-eye"></i>
                              </a>
                              <a [routerLink]="['/intranet/medical-history', pet.id]"
                                 class="btn btn-sm btn-outline-success"
                                 title="Historial médico">
                                <i class="bi bi-clipboard-pulse"></i>
                              </a>
                              <a [routerLink]="['/intranet/appointments/new']"
                                 [queryParams]="{petId: pet.id}"
                                 class="btn btn-sm btn-outline-info"
                                 title="Agendar cita">
                                <i class="bi bi-calendar-plus"></i>
                              </a>
                            </div>
                          </td>
                        </tr>
                      }
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .gradient-text {
      background: var(--primary-gradient);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-weight: 700;
    }

    .search-box {
      position: relative;
    }

    .search-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #6c757d;
      font-size: 1.25rem;
      z-index: 10;
    }

    .clear-search {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: #6c757d;
      cursor: pointer;
      font-size: 1.25rem;
      padding: 0;
      transition: color 0.3s ease;
    }

    .clear-search:hover {
      color: #dc3545;
    }

    .stats-summary {
      padding: 0.5rem 0;
    }

    .stat-badge {
      background: white;
      padding: 1rem 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 1rem;
    }

    .stat-badge i {
      font-size: 1.5rem;
    }

    .card {
      border: none;
      border-radius: 15px;
      overflow: hidden;
    }

    .card-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 1.25rem 1.5rem;
    }

    .card-header h5 {
      margin: 0;
      font-weight: 600;
      color: white;
    }

    .table thead th {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border: none;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 0.8125rem;
      letter-spacing: 0.5px;
      padding: 1rem 1.25rem;
      color: #495057;
      white-space: nowrap;
    }

    .table tbody td {
      padding: 1.25rem;
      vertical-align: middle;
      border-bottom: 1px solid rgba(0,0,0,0.05);
    }

    .pet-row {
      transition: all 0.3s ease;
    }

    .pet-row:hover {
      background-color: #f8f9fa;
      transform: scale(1.005);
    }

    .pet-name-cell {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .pet-indicator {
      font-size: 0.5rem;
    }

    .action-buttons {
      gap: 0.25rem;
    }

    .action-buttons .btn {
      transition: all 0.3s ease;
    }

    .action-buttons .btn:hover {
      transform: translateY(-2px);
    }

    .empty-state i {
      font-size: 3rem;
      color: #dee2e6;
    }

    @media (max-width: 768px) {
      .stats-summary {
        margin-top: 1rem;
      }

      .table {
        font-size: 0.875rem;
      }

      .action-buttons {
        flex-direction: column;
      }
    }
  `]
})
export default class PetsListComponent implements OnInit {
  private petsService = inject(PetsService);
  private ownersService = inject(OwnersService);

  pets: Pet[] = [];
  filteredPets: Pet[] = [];
  owners: Owner[] = [];
  loading = true;
  searchQuery = '';

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;

    this.petsService.getAllPets().subscribe(pets => {
      this.pets = pets;
      this.filteredPets = pets;
      this.loading = false;
    });

    this.ownersService.getAllOwners().subscribe(owners => {
      this.owners = owners;
    });
  }

  onSearch() {
    if (!this.searchQuery.trim()) {
      this.filteredPets = this.pets;
      return;
    }

    this.petsService.searchPets(this.searchQuery).subscribe(results => {
      this.filteredPets = results;
    });
  }

  getOwner(ownerId: string): Owner | undefined {
    return this.owners.find(o => o.id === ownerId);
  }
}
