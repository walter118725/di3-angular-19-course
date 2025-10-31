import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MedicalHistoryService } from '../../../../core/services/medical-history.service';
import { PetsService } from '../../../../core/services/pets.service';
import { OwnersService } from '../../../../core/services/owners.service';
import { MedicalHistory } from '../../../../interfaces/medical-history.interface';
import { Pet } from '../../../../interfaces/pet.interface';
import { Owner } from '../../../../interfaces/owner.interface';
import { PetAgePipe } from '../../../../shared/pipes/pet-age.pipe';
import { PetTypePipe } from '../../../../shared/pipes/pet-type.pipe';

@Component({
  selector: 'app-medical-history',
  imports: [CommonModule, RouterLink, PetAgePipe, PetTypePipe],
  template: `
    <div class="container-fluid py-4">
      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
        </div>
      } @else if (pet) {
        <div class="row mb-4">
          <div class="col-12">
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <h2>Historial Médico - {{ pet.name }}</h2>
                <p class="text-muted mb-0">
                  {{ pet.type | petType }} | {{ pet.breed }} | {{ pet.birthDate | petAge }}
                </p>
              </div>
              <a routerLink="/intranet/pets" class="btn btn-outline-secondary">
                <i class="bi bi-arrow-left"></i> Volver
              </a>
            </div>
          </div>
        </div>

        <div class="row">
          <!-- Pet Summary Card -->
          <div class="col-lg-4 mb-4">
            <div class="card shadow-sm">
              <div class="card-header bg-primary text-white">
                <h5 class="mb-0">Información de la Mascota</h5>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="text-muted small">Nombre</label>
                  <div class="fw-bold">{{ pet.name }}</div>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Tipo</label>
                  <div class="fw-bold">{{ pet.type | petType }}</div>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Raza</label>
                  <div class="fw-bold">{{ pet.breed }}</div>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Edad</label>
                  <div class="fw-bold">{{ pet.birthDate | petAge }}</div>
                </div>
                @if (latestRecord) {
                  <hr>
                  <div class="mb-3">
                    <label class="text-muted small">Último Peso Registrado</label>
                    <div class="fw-bold">{{ latestRecord.weight }} kg</div>
                  </div>
                  @if (latestRecord.temperature) {
                    <div class="mb-3">
                      <label class="text-muted small">Última Temperatura</label>
                      <div class="fw-bold">{{ latestRecord.temperature }}°C</div>
                    </div>
                  }
                  @if (latestRecord.nextVisitDate) {
                    <div class="alert alert-info mb-0">
                      <small>
                        <strong>Próxima Visita:</strong><br>
                        {{ latestRecord.nextVisitDate | date: 'dd/MM/yyyy' }}
                      </small>
                    </div>
                  }
                }
              </div>
            </div>

            @if (owner) {
              <div class="card shadow-sm mt-3">
                <div class="card-header">
                  <h6 class="mb-0">Dueño</h6>
                </div>
                <div class="card-body">
                  <div class="mb-2">
                    <strong>{{ owner.firstName }} {{ owner.lastName }}</strong>
                  </div>
                  <div class="mb-2 small">
                    <i class="bi bi-envelope"></i> {{ owner.email }}
                  </div>
                  <div class="small">
                    <i class="bi bi-telephone"></i> {{ owner.phone }}
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- Medical Records Timeline -->
          <div class="col-lg-8">
            <div class="card shadow-sm">
              <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">Registros Médicos</h5>
                <span class="badge bg-primary">{{ medicalRecords.length }} registros</span>
              </div>
              <div class="card-body">
                @if (medicalRecords.length === 0) {
                  <div class="text-center py-5 text-muted">
                    <i class="bi bi-clipboard-pulse fs-1"></i>
                    <p class="mt-3">No hay registros médicos para esta mascota</p>
                  </div>
                } @else {
                  <div class="timeline">
                    @for (record of medicalRecords; track record.id) {
                      <div class="timeline-item">
                        <div class="timeline-marker"></div>
                        <div class="timeline-content">
                          <div class="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <h6 class="mb-1">{{ getRecordTypeLabel(record.type) }}</h6>
                              <small class="text-muted">
                                <i class="bi bi-calendar"></i>
                                {{ record.date | date: 'dd/MM/yyyy' }}
                              </small>
                            </div>
                            <span [class]="getRecordTypeBadge(record.type)">
                              {{ getRecordTypeLabel(record.type) }}
                            </span>
                          </div>

                          <div class="row g-2 mb-2">
                            @if (record.weight) {
                              <div class="col-auto">
                                <small class="text-muted">
                                  <i class="bi bi-speedometer2"></i> Peso:
                                </small>
                                <strong> {{ record.weight }} kg</strong>
                              </div>
                            }
                            @if (record.temperature) {
                              <div class="col-auto">
                                <small class="text-muted">
                                  <i class="bi bi-thermometer-half"></i> Temp:
                                </small>
                                <strong> {{ record.temperature }}°C</strong>
                              </div>
                            }
                          </div>

                          <div class="mb-2">
                            <strong class="text-primary">Diagnóstico:</strong>
                            <p class="mb-1">{{ record.diagnosis }}</p>
                          </div>

                          <div class="mb-2">
                            <strong class="text-success">Tratamiento:</strong>
                            <p class="mb-1">{{ record.treatment }}</p>
                          </div>

                          @if (record.prescription) {
                            <div class="mb-2">
                              <strong class="text-warning">Prescripción:</strong>
                              <p class="mb-1">{{ record.prescription }}</p>
                            </div>
                          }

                          @if (record.notes) {
                            <div class="mb-2">
                              <strong>Notas:</strong>
                              <p class="mb-1 text-muted"><em>{{ record.notes }}</em></p>
                            </div>
                          }

                          @if (record.nextVisitDate) {
                            <div class="alert alert-info py-2 px-3 mb-0">
                              <small>
                                <i class="bi bi-calendar-check"></i>
                                Próxima visita: {{ record.nextVisitDate | date: 'dd/MM/yyyy' }}
                              </small>
                            </div>
                          }
                        </div>
                      </div>
                    }
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      } @else {
        <div class="alert alert-warning">
          Mascota no encontrada
        </div>
      }
    </div>
  `,
  styles: [`
    .timeline {
      position: relative;
      padding-left: 30px;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 10px;
      top: 0;
      bottom: 0;
      width: 2px;
      background: #dee2e6;
    }

    .timeline-item {
      position: relative;
      margin-bottom: 30px;
      padding-bottom: 30px;
      border-bottom: 1px solid #f0f0f0;
    }

    .timeline-item:last-child {
      border-bottom: none;
    }

    .timeline-marker {
      position: absolute;
      left: -24px;
      top: 0;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #0d6efd;
      border: 3px solid white;
      box-shadow: 0 0 0 2px #dee2e6;
    }

    .timeline-content {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 8px;
    }
  `]
})
export default class MedicalHistoryComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private medicalHistoryService = inject(MedicalHistoryService);
  private petsService = inject(PetsService);
  private ownersService = inject(OwnersService);

  pet?: Pet;
  owner?: Owner;
  medicalRecords: MedicalHistory[] = [];
  latestRecord?: MedicalHistory;
  loading = true;

  ngOnInit() {
    const petId = this.route.snapshot.paramMap.get('petId');
    if (petId) {
      this.loadData(petId);
    }
  }

  loadData(petId: string) {
    this.petsService.getPetById(petId).subscribe(pet => {
      this.pet = pet;
      if (pet) {
        this.loadOwner(pet.ownerId);
        this.loadMedicalHistory(pet.id);
      }
      this.loading = false;
    });
  }

  loadOwner(ownerId: string) {
    this.ownersService.getOwnerById(ownerId).subscribe(owner => {
      this.owner = owner;
    });
  }

  loadMedicalHistory(petId: string) {
    this.medicalHistoryService.getMedicalHistoriesByPetId(petId).subscribe(records => {
      this.medicalRecords = records;
      if (records.length > 0) {
        this.latestRecord = records[0];
      }
    });
  }

  getRecordTypeLabel(type: string): string {
    const labels: Record<string, string> = {
      'consultation': 'Consulta',
      'vaccination': 'Vacunación',
      'surgery': 'Cirugía',
      'treatment': 'Tratamiento',
      'diagnosis': 'Diagnóstico',
      'prescription': 'Prescripción'
    };
    return labels[type] || type;
  }

  getRecordTypeBadge(type: string): string {
    const badges: Record<string, string> = {
      'consultation': 'badge bg-primary',
      'vaccination': 'badge bg-success',
      'surgery': 'badge bg-danger',
      'treatment': 'badge bg-info',
      'diagnosis': 'badge bg-warning',
      'prescription': 'badge bg-secondary'
    };
    return badges[type] || 'badge bg-secondary';
  }
}
