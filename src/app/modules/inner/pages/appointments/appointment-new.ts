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
        <div class="col-lg-8 mx-auto">
          <div class="card shadow-sm">
            <div class="card-header bg-primary text-white">
              <h4 class="mb-0">Agendar Nueva Cita</h4>
            </div>
            <div class="card-body">
              <form [formGroup]="appointmentForm" (ngSubmit)="onSubmit()">
                <div class="row">
                  <!-- Owner Selection -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">Dueño *</label>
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
                    <label class="form-label fw-bold">Mascota *</label>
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

                  <!-- Appointment Type -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">Tipo de Cita *</label>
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
                    <label class="form-label fw-bold">Fecha *</label>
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
                    <label class="form-label fw-bold">Hora *</label>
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
                    <label class="form-label fw-bold">Duración (minutos)</label>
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
                    <label class="form-label fw-bold">Motivo de la Cita *</label>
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
                    <label class="form-label">Notas Adicionales</label>
                    <textarea class="form-control" formControlName="notes"
                      rows="3"
                      placeholder="Información adicional relevante (opcional)"></textarea>
                  </div>
                </div>

                <div class="d-flex gap-2 justify-content-end">
                  <button type="button" class="btn btn-secondary" (click)="goBack()">
                    Cancelar
                  </button>
                  <button type="submit" class="btn btn-primary" [disabled]="submitting">
                    @if (submitting) {
                      <span class="spinner-border spinner-border-sm me-2"></span>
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
  `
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
