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
          <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
            <span class="visually-hidden">Cargando...</span>
          </div>
          <p class="text-muted mt-3">Cargando historial médico...</p>
        </div>
      } @else if (pet) {
        <!-- Page Header -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="page-header">
              <div class="d-flex align-items-center">
                <div class="medical-avatar">
                  <i class="bi bi-clipboard-pulse"></i>
                </div>
                <div class="ms-3">
                  <h2 class="mb-1">Historial Médico - {{ pet.name }}</h2>
                  <p class="text-muted mb-0">
                    {{ pet.type | petType }} • {{ pet.breed }} • {{ pet.birthDate | petAge }}
                  </p>
                </div>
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
            <div class="card pet-info-card shadow">
              <div class="card-header">
                <h5 class="mb-0">
                  <i class="bi bi-heart-pulse"></i> Información de la Mascota
                </h5>
              </div>
              <div class="card-body">
                <div class="info-item">
                  <div class="info-label">
                    <i class="bi bi-tag"></i> Nombre
                  </div>
                  <div class="info-value">{{ pet.name }}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <i class="bi bi-paw"></i> Tipo
                  </div>
                  <div class="info-value">{{ pet.type | petType }}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <i class="bi bi-card-text"></i> Raza
                  </div>
                  <div class="info-value">{{ pet.breed }}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <i class="bi bi-calendar-event"></i> Edad
                  </div>
                  <div class="info-value">{{ pet.birthDate | petAge }}</div>
                </div>
                @if (latestRecord) {
                  <div class="latest-stats">
                    <h6 class="stats-title">Últimos Registros</h6>
                    <div class="stat-item">
                      <i class="bi bi-speedometer2"></i>
                      <div>
                        <span class="stat-label">Peso</span>
                        <span class="stat-value">{{ latestRecord.weight }} kg</span>
                      </div>
                    </div>
                    @if (latestRecord.temperature) {
                      <div class="stat-item">
                        <i class="bi bi-thermometer-half"></i>
                        <div>
                          <span class="stat-label">Temperatura</span>
                          <span class="stat-value">{{ latestRecord.temperature }}°C</span>
                        </div>
                      </div>
                    }
                  </div>
                  @if (latestRecord.nextVisitDate) {
                    <div class="next-visit-alert">
                      <i class="bi bi-calendar-check-fill"></i>
                      <div>
                        <strong>Próxima Visita</strong>
                        <div>{{ latestRecord.nextVisitDate | date: 'dd/MM/yyyy' }}</div>
                      </div>
                    </div>
                  }
                }
              </div>
            </div>

            @if (owner) {
              <div class="card owner-card shadow mt-3">
                <div class="card-header">
                  <h6 class="mb-0">
                    <i class="bi bi-person-circle"></i> Dueño
                  </h6>
                </div>
                <div class="card-body">
                  <div class="owner-name">
                    {{ owner.firstName }} {{ owner.lastName }}
                  </div>
                  <div class="owner-contact">
                    <div class="contact-item">
                      <i class="bi bi-envelope-fill"></i>
                      <span>{{ owner.email }}</span>
                    </div>
                    <div class="contact-item">
                      <i class="bi bi-telephone-fill"></i>
                      <span>{{ owner.phone }}</span>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- Medical Records Timeline -->
          <div class="col-lg-8">
            <div class="card records-card shadow">
              <div class="card-header">
                <div class="d-flex justify-content-between align-items-center">
                  <h5 class="mb-0">
                    <i class="bi bi-journal-medical"></i> Registros Médicos
                  </h5>
                  <span class="records-count">{{ medicalRecords.length }} registros</span>
                </div>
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
    .page-header {
      background: white;
      padding: 1.5rem 2rem;
      border-radius: 15px;
      box-shadow: 0 2px 15px rgba(0,0,0,0.08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .medical-avatar {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      color: white;
      box-shadow: 0 4px 12px rgba(17, 153, 142, 0.3);
    }

    .page-header h2 {
      color: #2c3e50;
      font-weight: 700;
      margin: 0;
    }

    .card {
      border: none;
      border-radius: 15px;
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .card:hover {
      box-shadow: 0 5px 25px rgba(0,0,0,0.12) !important;
    }

    .pet-info-card .card-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.25rem 1.5rem;
    }

    .pet-info-card .card-header h5 {
      color: white;
      font-weight: 600;
      margin: 0;
    }

    .info-item {
      padding: 1rem 0;
      border-bottom: 1px solid #f0f0f0;
    }

    .info-item:last-child {
      border-bottom: none;
    }

    .info-label {
      font-size: 0.8125rem;
      color: #6c757d;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 0.25rem;
    }

    .info-label i {
      margin-right: 0.25rem;
      color: #667eea;
    }

    .info-value {
      font-size: 1.125rem;
      color: #2c3e50;
      font-weight: 600;
    }

    .latest-stats {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 10px;
      margin-top: 1rem;
    }

    .stats-title {
      color: #667eea;
      font-weight: 700;
      font-size: 0.875rem;
      text-transform: uppercase;
      margin-bottom: 0.75rem;
      letter-spacing: 0.5px;
    }

    .stat-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 0;
      border-bottom: 1px solid #e9ecef;
    }

    .stat-item:last-child {
      border-bottom: none;
    }

    .stat-item i {
      font-size: 1.5rem;
      color: #667eea;
    }

    .stat-label {
      display: block;
      font-size: 0.75rem;
      color: #6c757d;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-value {
      display: block;
      font-size: 1.25rem;
      font-weight: 700;
      color: #2c3e50;
    }

    .next-visit-alert {
      background: linear-gradient(135deg, #d1ecf1 0%, #bee5eb 100%);
      border-left: 4px solid #0dcaf0;
      padding: 1rem;
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-top: 1rem;
    }

    .next-visit-alert i {
      font-size: 1.5rem;
      color: #0dcaf0;
    }

    .next-visit-alert strong {
      display: block;
      color: #055160;
      font-size: 0.875rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .next-visit-alert div div {
      font-size: 1.125rem;
      font-weight: 700;
      color: #0dcaf0;
    }

    .owner-card .card-header {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      color: white;
      padding: 1rem 1.5rem;
    }

    .owner-card .card-header h6 {
      color: white;
      font-weight: 600;
      margin: 0;
    }

    .owner-name {
      font-size: 1.25rem;
      font-weight: 700;
      color: #2c3e50;
      margin-bottom: 1rem;
    }

    .owner-contact {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #495057;
    }

    .contact-item i {
      color: #667eea;
      font-size: 1rem;
    }

    .records-card .card-header {
      background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
      color: white;
      padding: 1.25rem 1.5rem;
    }

    .records-card .card-header h5 {
      color: white;
      font-weight: 600;
      margin: 0;
    }

    .records-count {
      background: rgba(255,255,255,0.25);
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-weight: 700;
      font-size: 0.875rem;
    }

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
      width: 3px;
      background: linear-gradient(to bottom, #667eea, #764ba2);
      border-radius: 3px;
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
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: white;
      border: 4px solid #667eea;
      box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
      z-index: 1;
    }

    .timeline-content {
      background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
      padding: 1.5rem;
      border-radius: 12px;
      border-left: 4px solid #667eea;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      transition: all 0.3s ease;
    }

    .timeline-content:hover {
      box-shadow: 0 4px 16px rgba(0,0,0,0.1);
      transform: translateX(4px);
    }

    @media (max-width: 768px) {
      .page-header {
        padding: 1.25rem 1.5rem;
      }

      .medical-avatar {
        width: 60px;
        height: 60px;
        font-size: 1.5rem;
      }

      .page-header h2 {
        font-size: 1.5rem;
      }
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
