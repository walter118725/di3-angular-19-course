import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PetsService } from '../../../../core/services/pets.service';
import { OwnersService } from '../../../../core/services/owners.service';
import { AppointmentsService } from '../../../../core/services/appointments.service';
import { Pet } from '../../../../interfaces/pet.interface';
import { Owner } from '../../../../interfaces/owner.interface';
import { Appointment } from '../../../../interfaces/appointment.interface';
import { PetTypePipe } from '../../../../shared/pipes/pet-type.pipe';
import { PetAgePipe } from '../../../../shared/pipes/pet-age.pipe';
import { AppointmentStatusPipe } from '../../../../shared/pipes/appointment-status.pipe';
import { AppointmentTypePipe } from '../../../../shared/pipes/appointment-type.pipe';
import { RelativeDatePipe } from '../../../../shared/pipes/relative-date.pipe';

@Component({
  selector: 'app-pet-detail',
  imports: [
    CommonModule,
    RouterLink,
    PetTypePipe,
    PetAgePipe,
    AppointmentStatusPipe,
    AppointmentTypePipe,
    RelativeDatePipe
  ],
  template: `
    <div class="container-fluid py-4">
      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
            <span class="visually-hidden">Cargando...</span>
          </div>
          <p class="text-muted mt-3">Cargando información...</p>
        </div>
      } @else if (pet) {
        <!-- Page Header -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="page-header">
              <div class="d-flex align-items-center">
                <div class="pet-avatar">
                  <i class="bi bi-heart-pulse-fill"></i>
                </div>
                <div class="ms-3">
                  <h2 class="mb-1">{{ pet.name }}</h2>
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
          <!-- Pet Info Card -->
          <div class="col-lg-4 mb-4">
            <div class="card info-card shadow">
              <div class="card-header">
                <h5 class="mb-0">
                  <i class="bi bi-info-circle"></i> Información General
                </h5>
              </div>
              <div class="card-body">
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
                    <i class="bi bi-gender-ambiguous"></i> Género
                  </div>
                  <div class="info-value">
                    {{ pet.gender === 'male' ? '♂ Macho' : '♀ Hembra' }}
                  </div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <i class="bi bi-calendar-event"></i> Edad
                  </div>
                  <div class="info-value">{{ pet.birthDate | petAge }}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <i class="bi bi-palette"></i> Color
                  </div>
                  <div class="info-value">{{ pet.color }}</div>
                </div>
                <div class="info-item">
                  <div class="info-label">
                    <i class="bi bi-speedometer2"></i> Peso
                  </div>
                  <div class="info-value">{{ pet.weight }} kg</div>
                </div>
                @if (pet.microchipNumber) {
                  <div class="info-item">
                    <div class="info-label">
                      <i class="bi bi-upc-scan"></i> Microchip
                    </div>
                    <div class="info-value">{{ pet.microchipNumber }}</div>
                  </div>
                }

                <div class="action-buttons mt-4">
                  <a [routerLink]="['/intranet/medical-history', pet.id]" class="btn btn-success btn-action">
                    <i class="bi bi-clipboard-pulse"></i>
                    <span>Ver Historial Médico</span>
                  </a>
                  <a [routerLink]="['/intranet/appointments/new']" [queryParams]="{petId: pet.id}" class="btn btn-primary btn-action">
                    <i class="bi bi-calendar-plus"></i>
                    <span>Agendar Cita</span>
                  </a>
                </div>
              </div>
            </div>

            <!-- Owner Info Card -->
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
                  <div class="owner-address">
                    <i class="bi bi-geo-alt-fill"></i>
                    <div>
                      {{ owner.address }}<br>
                      {{ owner.city }}, {{ owner.state }} {{ owner.zipCode }}
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- Appointments List -->
          <div class="col-lg-8">
            <div class="card appointments-card shadow">
              <div class="card-header">
                <div class="d-flex justify-content-between align-items-center">
                  <h5 class="mb-0">
                    <i class="bi bi-calendar-check"></i> Próximas Citas
                  </h5>
                  <a [routerLink]="['/intranet/appointments/new']" [queryParams]="{petId: pet.id}" class="btn btn-sm btn-light">
                    <i class="bi bi-plus-circle"></i> Nueva Cita
                  </a>
                </div>
              </div>
              <div class="card-body">
                @if (upcomingAppointments.length === 0) {
                  <p class="text-muted text-center py-4">No hay citas programadas</p>
                } @else {
                  <div class="list-group list-group-flush">
                    @for (appointment of upcomingAppointments; track appointment.id) {
                      <div class="list-group-item">
                        <div class="d-flex justify-content-between align-items-start">
                          <div>
                            <h6 class="mb-1">{{ appointment.type | appointmentType }}</h6>
                            <p class="mb-1">{{ appointment.reason }}</p>
                            <small class="text-muted">
                              <i class="bi bi-calendar"></i>
                              {{ appointment.appointmentDate | relativeDate }} a las {{ appointment.appointmentTime }}
                            </small>
                          </div>
                          <span [class]="getStatusBadgeClass(appointment.status)">
                            {{ appointment.status | appointmentStatus }}
                          </span>
                        </div>
                      </div>
                    }
                  </div>
                }
              </div>
            </div>

            <div class="card history-card shadow mt-3">
              <div class="card-header">
                <h5 class="mb-0">
                  <i class="bi bi-clock-history"></i> Historial de Citas
                </h5>
              </div>
              <div class="card-body">
                @if (pastAppointments.length === 0) {
                  <p class="text-muted text-center py-4">No hay historial de citas</p>
                } @else {
                  <div class="table-responsive">
                    <table class="table table-sm">
                      <thead>
                        <tr>
                          <th>Fecha</th>
                          <th>Tipo</th>
                          <th>Razón</th>
                          <th>Estado</th>
                        </tr>
                      </thead>
                      <tbody>
                        @for (appointment of pastAppointments; track appointment.id) {
                          <tr>
                            <td>{{ appointment.appointmentDate | date: 'dd/MM/yyyy' }}</td>
                            <td>{{ appointment.type | appointmentType }}</td>
                            <td>{{ appointment.reason }}</td>
                            <td>
                              <span [class]="getStatusBadgeClass(appointment.status)" class="badge-sm">
                                {{ appointment.status | appointmentStatus }}
                              </span>
                            </td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      } @else {
        <div class="alert alert-danger">
          <i class="bi bi-exclamation-triangle"></i>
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

    .pet-avatar {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      color: white;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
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

    .info-card .card-header {
      background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
      color: white;
      padding: 1.25rem 1.5rem;
    }

    .info-card .card-header h5 {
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

    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      padding-top: 1rem;
      border-top: 2px solid #f0f0f0;
    }

    .btn-action {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.875rem 1.25rem;
      border-radius: 10px;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-action:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .btn-action i {
      font-size: 1.25rem;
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
      margin-bottom: 1rem;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0;
      color: #495057;
    }

    .contact-item i {
      color: #667eea;
      font-size: 1rem;
    }

    .owner-address {
      display: flex;
      gap: 0.5rem;
      padding: 0.75rem;
      background: #f8f9fa;
      border-radius: 8px;
      font-size: 0.9rem;
      color: #6c757d;
    }

    .owner-address i {
      color: #dc3545;
      margin-top: 0.125rem;
      flex-shrink: 0;
    }

    .appointments-card .card-header,
    .history-card .card-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.25rem 1.5rem;
    }

    .appointments-card .card-header h5,
    .history-card .card-header h5 {
      color: white;
      font-weight: 600;
      margin: 0;
    }

    .btn-light {
      background: white;
      color: #667eea;
      font-weight: 600;
      border: none;
      transition: all 0.3s ease;
    }

    .btn-light:hover {
      background: rgba(255,255,255,0.9);
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    @media (max-width: 768px) {
      .page-header {
        padding: 1.25rem 1.5rem;
      }

      .pet-avatar {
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
export default class PetDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private petsService = inject(PetsService);
  private ownersService = inject(OwnersService);
  private appointmentsService = inject(AppointmentsService);

  pet?: Pet;
  owner?: Owner;
  upcomingAppointments: Appointment[] = [];
  pastAppointments: Appointment[] = [];
  loading = true;

  ngOnInit() {
    const petId = this.route.snapshot.paramMap.get('id');
    if (petId) {
      this.loadPet(petId);
    }
  }

  loadPet(petId: string) {
    this.petsService.getPetById(petId).subscribe(pet => {
      this.pet = pet;
      if (pet) {
        this.loadOwner(pet.ownerId);
        this.loadAppointments(pet.id);
      }
      this.loading = false;
    });
  }

  loadOwner(ownerId: string) {
    this.ownersService.getOwnerById(ownerId).subscribe(owner => {
      this.owner = owner;
    });
  }

  loadAppointments(petId: string) {
    this.appointmentsService.getAppointmentsByPetId(petId).subscribe(appointments => {
      const now = new Date();
      this.upcomingAppointments = appointments
        .filter(a => new Date(a.appointmentDate) >= now && a.status !== 'cancelled')
        .sort((a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime());

      this.pastAppointments = appointments
        .filter(a => new Date(a.appointmentDate) < now || a.status === 'completed')
        .sort((a, b) => new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime())
        .slice(0, 10);
    });
  }

  getStatusBadgeClass(status: string): string {
    const classes: Record<string, string> = {
      'scheduled': 'badge bg-primary',
      'confirmed': 'badge bg-success',
      'in-progress': 'badge bg-info',
      'completed': 'badge bg-secondary',
      'cancelled': 'badge bg-danger',
      'no-show': 'badge bg-warning'
    };
    return classes[status] || 'badge bg-secondary';
  }
}
