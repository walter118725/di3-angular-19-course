import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AppointmentsService } from '../../../../core/services/appointments.service';
import { PetsService } from '../../../../core/services/pets.service';
import { OwnersService } from '../../../../core/services/owners.service';
import { Pet } from '../../../../interfaces/pet.interface';
import { Owner } from '../../../../interfaces/owner.interface';
import { AppointmentType, AppointmentSlot } from '../../../../interfaces/appointment.interface';

@Component({
  selector: 'app-appointment-new',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container-fluid py-4">
      <div class="row">
        <div class="col-lg-10 mx-auto">
          <div class="card shadow-lg">
            <div class="card-header">
              <div class="d-flex align-items-center">
                <i class="bi bi-calendar-plus-fill me-3 fs-3"></i>
                <div>
                  <h4 class="mb-0">Agendar Nueva Cita</h4>
                  <small class="text-white-50">Complete el formulario para agendar una cita</small>
                </div>
              </div>
            </div>
            <div class="card-body p-4">
              <form [formGroup]="appointmentForm" (ngSubmit)="onSubmit()">
                <!-- Owner & Pet Section -->
                <div class="form-section mb-4">
                  <h5 class="section-title">
                    <i class="bi bi-people-fill"></i> Información del Paciente
                  </h5>
                  <div class="row">
                  <!-- Owner Selection -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                      <i class="bi bi-person"></i> Dueño *
                    </label>
                    <select class="form-select" formControlName="ownerId"
                      (change)="onOwnerChange()"
                      [class.is-invalid]="isFieldInvalid('ownerId')">
                      <option value="">Seleccionar dueño...</option>
                      @for (owner of owners; track owner.id) {
                        <option [value]="owner.id">
                          {{ owner.firstName }} {{ owner.lastName }}
                        </option>
                      }
                    </select>
                    @if (isFieldInvalid('ownerId')) {
                      <div class="invalid-feedback">
                        Por favor seleccione un dueño
                      </div>
                    }
                  </div>

                  <!-- Pet Selection -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                      <i class="bi bi-heart"></i> Mascota *
                    </label>
                    <select class="form-select" formControlName="petId"
                      [class.is-invalid]="isFieldInvalid('petId')">
                      <option value="">Seleccionar mascota...</option>
                      @for (pet of ownerPets; track pet.id) {
                        <option [value]="pet.id">
                          {{ pet.name }} ({{ pet.type }})
                        </option>
                      }
                    </select>
                    @if (isFieldInvalid('petId')) {
                      <div class="invalid-feedback">
                        Por favor seleccione una mascota
                      </div>
                    }
                  </div>
                  </div>
                </div>

                <!-- Appointment Details Section -->
                <div class="form-section mb-4">
                  <h5 class="section-title">
                    <i class="bi bi-calendar-event"></i> Detalles de la Cita
                  </h5>
                  <div class="row">
                  <!-- Appointment Type -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                      <i class="bi bi-tag"></i> Tipo de Cita *
                    </label>
                    <select class="form-select" formControlName="type"
                      [class.is-invalid]="isFieldInvalid('type')">
                      <option value="">Seleccionar...</option>
                      <option value="consultation">Consulta</option>
                      <option value="vaccination">Vacunación</option>
                      <option value="surgery">Cirugía</option>
                      <option value="checkup">Revisión</option>
                      <option value="emergency">Emergencia</option>
                      <option value="grooming">Estética</option>
                    </select>
                    @if (isFieldInvalid('type')) {
                      <div class="invalid-feedback">
                        Seleccione el tipo de cita
                      </div>
                    }
                  </div>

                  <!-- Date Selection -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                      <i class="bi bi-calendar3"></i> Fecha *
                    </label>
                    <input type="date" class="form-control" formControlName="appointmentDate"
                      [min]="minDate"
                      (change)="onDateChange()"
                      [class.is-invalid]="isFieldInvalid('appointmentDate')">
                    @if (isFieldInvalid('appointmentDate')) {
                      <div class="invalid-feedback">
                        Seleccione una fecha válida
                      </div>
                    }
                  </div>

                  <!-- Time Selection -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                      <i class="bi bi-clock"></i> Hora *
                    </label>
                    @if (loadingSlots) {
                      <div class="form-control">
                        <span class="spinner-border spinner-border-sm"></span> Cargando horarios...
                      </div>
                    } @else {
                      <select class="form-select" formControlName="appointmentTime"
                        [class.is-invalid]="isFieldInvalid('appointmentTime')">
                        <option value="">Seleccionar hora...</option>
                        @for (slot of availableSlots; track slot.time) {
                          <option [value]="slot.time" [disabled]="!slot.available">
                            {{ slot.time }} {{ !slot.available ? '(No disponible)' : '' }}
                          </option>
                        }
                      </select>
                    }
                    @if (isFieldInvalid('appointmentTime')) {
                      <div class="invalid-feedback">
                        Seleccione una hora
                      </div>
                    }
                  </div>

                  <!-- Duration -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">
                      <i class="bi bi-hourglass-split"></i> Duración (minutos)
                    </label>
                    <select class="form-select" formControlName="duration">
                      <option value="20">20 minutos</option>
                      <option value="30">30 minutos</option>
                      <option value="45">45 minutos</option>
                      <option value="60">1 hora</option>
                      <option value="90">1.5 horas</option>
                      <option value="120">2 horas</option>
                    </select>
                  </div>

                  <!-- Reason -->
                  <div class="col-12 mb-3">
                    <label class="form-label fw-bold">
                      <i class="bi bi-chat-left-text"></i> Motivo de la Cita *
                    </label>
                    <input type="text" class="form-control" formControlName="reason"
                      placeholder="Ej: Revisión anual, vacunación, problemas de salud..."
                      [class.is-invalid]="isFieldInvalid('reason')">
                    @if (isFieldInvalid('reason')) {
                      <div class="invalid-feedback">
                        El motivo es obligatorio
                      </div>
                    }
                  </div>

                  <!-- Notes -->
                  <div class="col-12 mb-3">
                    <label class="form-label">
                      <i class="bi bi-file-text"></i> Notas Adicionales
                    </label>
                    <textarea class="form-control" formControlName="notes"
                      rows="3"
                      placeholder="Información adicional relevante (opcional)"></textarea>
                  </div>
                  </div>
                </div>

                <!-- Form Actions -->
                <div class="form-actions">
                  <button type="button" class="btn btn-lg btn-secondary" (click)="goBack()">
                    <i class="bi bi-x-circle"></i> Cancelar
                  </button>
                  <button type="submit" class="btn btn-lg btn-primary" [disabled]="submitting">
                    @if (submitting) {
                      <span class="spinner-border spinner-border-sm me-2"></span>
                    } @else {
                      <i class="bi bi-check-circle me-2"></i>
                    }
                    Agendar Cita
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: none;
      border-radius: 15px;
      overflow: hidden;
    }

    .card-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 1.5rem 2rem;
    }

    .card-header h4 {
      color: white;
      font-weight: 700;
    }

    .form-section {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 10px;
      margin-bottom: 1.5rem;
    }

    .section-title {
      color: #667eea;
      font-weight: 700;
      margin-bottom: 1.25rem;
      padding-bottom: 0.75rem;
      border-bottom: 2px solid #e9ecef;
    }

    .section-title i {
      margin-right: 0.5rem;
    }

    .form-label {
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 0.5rem;
    }

    .form-label i {
      color: #667eea;
      margin-right: 0.25rem;
    }

    .form-control, .form-select {
      border-radius: 10px;
      border: 2px solid #e9ecef;
      padding: 0.75rem 1rem;
      transition: all 0.3s ease;
    }

    .form-control:focus, .form-select:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 0.25rem rgba(102, 126, 234, 0.15);
    }

    .form-control.is-invalid, .form-select.is-invalid {
      border-color: #dc3545;
    }

    .invalid-feedback {
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      padding-top: 2rem;
      border-top: 2px solid #e9ecef;
      margin-top: 2rem;
    }

    .btn {
      border-radius: 10px;
      padding: 0.625rem 1.5rem;
      font-weight: 600;
      transition: all 0.3s ease;
      border: none;
      box-shadow: 0 2px 4px rgba(0,0,0,0.08);
    }

    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .btn:active {
      transform: translateY(0);
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .btn-secondary {
      background: linear-gradient(135deg, #6c757d 0%, #5a6268 100%);
    }

    .spinner-border-sm {
      width: 1rem;
      height: 1rem;
    }

    @media (max-width: 768px) {
      .card-header {
        padding: 1.25rem 1.5rem;
      }

      .card-body {
        padding: 1.5rem !important;
      }

      .form-section {
        padding: 1rem;
      }

      .form-actions {
        flex-direction: column;
      }

      .form-actions .btn {
        width: 100%;
      }
    }
  `]
})
export default class AppointmentNewComponent implements OnInit {
  private fb = inject(FormBuilder);
  private appointmentsService = inject(AppointmentsService);
  private petsService = inject(PetsService);
  private ownersService = inject(OwnersService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  owners: Owner[] = [];
  pets: Pet[] = [];
  ownerPets: Pet[] = [];
  availableSlots: AppointmentSlot[] = [];
  submitting = false;
  loadingSlots = false;
  minDate = new Date().toISOString().split('T')[0];

  appointmentForm = this.fb.group({
    ownerId: ['', Validators.required],
    petId: ['', Validators.required],
    type: ['', Validators.required],
    appointmentDate: ['', Validators.required],
    appointmentTime: ['', Validators.required],
    duration: [30],
    reason: ['', Validators.required],
    notes: ['']
  });

  ngOnInit() {
    this.loadData();

    // Check if petId is provided in query params
    this.route.queryParams.subscribe(params => {
      if (params['petId']) {
        this.petsService.getPetById(params['petId']).subscribe(pet => {
          if (pet) {
            this.appointmentForm.patchValue({
              petId: pet.id,
              ownerId: pet.ownerId
            });
            this.onOwnerChange();
          }
        });
      }
    });
  }

  loadData() {
    this.ownersService.getAllOwners().subscribe(owners => {
      this.owners = owners;
    });

    this.petsService.getAllPets().subscribe(pets => {
      this.pets = pets;
    });
  }

  onOwnerChange() {
    const ownerId = this.appointmentForm.get('ownerId')?.value;
    if (ownerId) {
      this.ownerPets = this.pets.filter(p => p.ownerId === ownerId);
    } else {
      this.ownerPets = [];
    }
  }

  onDateChange() {
    const dateStr = this.appointmentForm.get('appointmentDate')?.value;
    if (dateStr) {
      this.loadAvailableSlots(new Date(dateStr));
    }
  }

  loadAvailableSlots(date: Date) {
    this.loadingSlots = true;
    this.appointmentsService.getAvailableSlots(date).subscribe(slots => {
      this.availableSlots = slots;
      this.loadingSlots = false;
    });
  }

  onSubmit() {
    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }

    this.submitting = true;

    const formValue = this.appointmentForm.value;
    const appointmentData = {
      ...formValue,
      appointmentDate: new Date(formValue.appointmentDate!),
      type: formValue.type as AppointmentType,
    };

    this.appointmentsService.createAppointment(appointmentData as any).subscribe({
      next: () => {
        this.router.navigate(['/intranet/appointments']);
      },
      error: () => {
        this.submitting = false;
      }
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.appointmentForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  goBack() {
    this.router.navigate(['/intranet/appointments']);
  }
}
