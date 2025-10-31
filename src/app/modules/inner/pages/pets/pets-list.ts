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
      <div class="row mb-4">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center">
            <h2>Gestión de Mascotas</h2>
            <a routerLink="/intranet/pets/register" class="btn btn-primary">
              <i class="bi bi-plus-circle"></i> Registrar Nueva Mascota
            </a>
          </div>
        </div>
      </div>

      <div class="row mb-3">
        <div class="col-md-6">
          <input
            type="text"
            class="form-control"
            placeholder="Buscar por nombre, raza o tipo..."
            [(ngModel)]="searchQuery"
            (input)="onSearch()"
          />
        </div>
      </div>

      <div class="row">
        <div class="col-12">
          <div class="card shadow-sm">
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-hover">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Tipo</th>
                      <th>Raza</th>
                      <th>Edad</th>
                      <th>Peso</th>
                      <th>Dueño</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    @if (loading) {
                      <tr>
                        <td colspan="7" class="text-center py-4">
                          <div class="spinner-border text-primary" role="status">
                            <span class="visually-hidden">Cargando...</span>
                          </div>
                        </td>
                      </tr>
                    } @else if (filteredPets.length === 0) {
                      <tr>
                        <td colspan="7" class="text-center py-4 text-muted">
                          No se encontraron mascotas
                        </td>
                      </tr>
                    } @else {
                      @for (pet of filteredPets; track pet.id) {
                        <tr>
                          <td>
                            <strong>{{ pet.name }}</strong>
                            <br>
                            <small class="text-muted">{{ pet.gender === 'male' ? 'Macho' : 'Hembra' }}</small>
                          </td>
                          <td>{{ pet.type | petType }}</td>
                          <td>{{ pet.breed }}</td>
                          <td>{{ pet.birthDate | petAge }}</td>
                          <td>{{ pet.weight }} kg</td>
                          <td>
                            @if (getOwner(pet.ownerId); as owner) {
                              {{ owner.firstName }} {{ owner.lastName }}
                              <br>
                              <small class="text-muted">{{ owner.phone }}</small>
                            }
                          </td>
                          <td>
                            <div class="btn-group btn-group-sm">
                              <a [routerLink]="['/intranet/pets', pet.id]" class="btn btn-outline-primary" title="Ver detalles">
                                <i class="bi bi-eye"></i>
                              </a>
                              <a [routerLink]="['/intranet/medical-history', pet.id]" class="btn btn-outline-success" title="Historial médico">
                                <i class="bi bi-clipboard-pulse"></i>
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
    .table th {
      background-color: #f8f9fa;
      font-weight: 600;
    }

    .btn-group-sm .btn {
      padding: 0.25rem 0.5rem;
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
