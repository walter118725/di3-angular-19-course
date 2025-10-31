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
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
        </div>
      } @else if (pet) {
        <div class="row">
          <!-- Pet Info Card -->
          <div class="col-lg-4 mb-4">
            <div class="card shadow-sm">
              <div class="card-header bg-primary text-white">
                <h5 class="mb-0">{{ pet.name }}</h5>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="text-muted small">Tipo</label>
                  <div class="fw-bold">{{ pet.type | petType }}</div>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Raza</label>
                  <div class="fw-bold">{{ pet.breed }}</div>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Género</label>
                  <div class="fw-bold">{{ pet.gender === 'male' ? 'Macho' : 'Hembra' }}</div>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Edad</label>
                  <div class="fw-bold">{{ pet.birthDate | petAge }}</div>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Color</label>
                  <div class="fw-bold">{{ pet.color }}</div>
                </div>
                <div class="mb-3">
                  <label class="text-muted small">Peso</label>
                  <div class="fw-bold">{{ pet.weight }} kg</div>
                </div>
                @if (pet.microchipNumber) {
                  <div class="mb-3">
                    <label class="text-muted small">Microchip</label>
                    <div class="fw-bold">{{ pet.microchipNumber }}</div>
                  </div>
                }

                <div class="d-grid gap-2 mt-4">
                  <a [routerLink]="['/intranet/medical-history', pet.id]" class="btn btn-success">
                    Ver Historial Médico
                  </a>
                  <a [routerLink]="['/intranet/appointments/new']" [queryParams]="{petId: pet.id}" class="btn btn-primary">
                    Agendar Cita
                  </a>
                </div>
              </div>
            </div>

            <!-- Owner Info Card -->
            @if (owner) {
              <div class="card shadow-sm mt-3">
                <div class="card-header">
                  <h6 class="mb-0">Información del Dueño</h6>
                </div>
                <div class="card-body">
                  <div class="mb-2">
                    <strong>{{ owner.firstName }} {{ owner.lastName }}</strong>
                  </div>
                  <div class="mb-2">
                    <i class="bi bi-envelope"></i> {{ owner.email }}
                  </div>
                  <div class="mb-2">
                    <i class="bi bi-telephone"></i> {{ owner.phone }}
                  </div>
                  <div class="small text-muted">
                    {{ owner.address }}<br>
                    {{ owner.city }}, {{ owner.state }} {{ owner.zipCode }}
                  </div>
                </div>
              </div>
            }
          </div>

          <!-- Appointments List -->
          <div class="col-lg-8">
            <div class="card shadow-sm">
              <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">Próximas Citas</h5>
                <a [routerLink]="['/intranet/appointments/new']" [queryParams]="{petId: pet.id}" class="btn btn-sm btn-primary">
                  Nueva Cita
                </a>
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

            <div class="card shadow-sm mt-3">
              <div class="card-header">
                <h5 class="mb-0">Historial de Citas</h5>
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

        <div class="mt-3">
          <a routerLink="/intranet/pets" class="btn btn-outline-secondary">
            <i class="bi bi-arrow-left"></i> Volver a la lista
          </a>
        </div>
      } @else {
        <div class="alert alert-warning">
          Mascota no encontrada
        </div>
      }
    </div>
  `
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
