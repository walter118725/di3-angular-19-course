import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PetsService } from '../../../../core/services/pets.service';
import { OwnersService } from '../../../../core/services/owners.service';
import { Owner } from '../../../../interfaces/owner.interface';
import { PetType, PetGender } from '../../../../interfaces/pet.interface';

@Component({
  selector: 'app-pet-register',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container-fluid py-4">
      <div class="row">
        <div class="col-lg-8 mx-auto">
          <div class="card shadow-sm">
            <div class="card-header bg-primary text-white">
              <h4 class="mb-0">Registro de Nueva Mascota</h4>
            </div>
            <div class="card-body">
              <form [formGroup]="petForm" (ngSubmit)="onSubmit()">
                <div class="row">
                  <!-- Owner Selection -->
                  <div class="col-md-12 mb-3">
                    <label class="form-label fw-bold">Dueño *</label>
                    <div class="d-flex gap-2">
                      <select class="form-select" formControlName="ownerId"
                        [class.is-invalid]="isFieldInvalid('ownerId')">
                        <option value="">Seleccionar dueño...</option>
                        @for (owner of owners; track owner.id) {
                          <option [value]="owner.id">
                            {{ owner.firstName }} {{ owner.lastName }} - {{ owner.email }}
                          </option>
                        }
                      </select>
                      <button type="button" class="btn btn-outline-primary" (click)="showOwnerForm = !showOwnerForm">
                        {{ showOwnerForm ? 'Cancelar' : 'Nuevo Dueño' }}
                      </button>
                    </div>
                    @if (isFieldInvalid('ownerId')) {
                      <div class="invalid-feedback d-block">
                        Por favor seleccione un dueño
                      </div>
                    }
                  </div>

                  <!-- New Owner Form -->
                  @if (showOwnerForm) {
                    <div class="col-12 mb-3">
                      <div class="card bg-light">
                        <div class="card-body">
                          <h6 class="card-title">Datos del Nuevo Dueño</h6>
                          <form [formGroup]="ownerForm">
                            <div class="row">
                              <div class="col-md-6 mb-2">
                                <label class="form-label">Nombre *</label>
                                <input type="text" class="form-control" formControlName="firstName"
                                  [class.is-invalid]="isOwnerFieldInvalid('firstName')">
                              </div>
                              <div class="col-md-6 mb-2">
                                <label class="form-label">Apellido *</label>
                                <input type="text" class="form-control" formControlName="lastName"
                                  [class.is-invalid]="isOwnerFieldInvalid('lastName')">
                              </div>
                              <div class="col-md-6 mb-2">
                                <label class="form-label">Email *</label>
                                <input type="email" class="form-control" formControlName="email"
                                  [class.is-invalid]="isOwnerFieldInvalid('email')">
                              </div>
                              <div class="col-md-6 mb-2">
                                <label class="form-label">Teléfono *</label>
                                <input type="tel" class="form-control" formControlName="phone"
                                  [class.is-invalid]="isOwnerFieldInvalid('phone')">
                              </div>
                              <div class="col-12 mb-2">
                                <label class="form-label">Dirección *</label>
                                <input type="text" class="form-control" formControlName="address"
                                  [class.is-invalid]="isOwnerFieldInvalid('address')">
                              </div>
                              <div class="col-md-4 mb-2">
                                <label class="form-label">Ciudad *</label>
                                <input type="text" class="form-control" formControlName="city"
                                  [class.is-invalid]="isOwnerFieldInvalid('city')">
                              </div>
                              <div class="col-md-4 mb-2">
                                <label class="form-label">Provincia *</label>
                                <input type="text" class="form-control" formControlName="state"
                                  [class.is-invalid]="isOwnerFieldInvalid('state')">
                              </div>
                              <div class="col-md-4 mb-2">
                                <label class="form-label">Código Postal *</label>
                                <input type="text" class="form-control" formControlName="zipCode"
                                  [class.is-invalid]="isOwnerFieldInvalid('zipCode')">
                              </div>
                              <div class="col-12">
                                <button type="button" class="btn btn-sm btn-success" (click)="createOwner()">
                                  Crear Dueño
                                </button>
                              </div>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>
                  }

                  <!-- Pet Details -->
                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">Nombre de la Mascota *</label>
                    <input type="text" class="form-control" formControlName="name"
                      [class.is-invalid]="isFieldInvalid('name')">
                    @if (isFieldInvalid('name')) {
                      <div class="invalid-feedback">
                        El nombre es obligatorio
                      </div>
                    }
                  </div>

                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">Tipo *</label>
                    <select class="form-select" formControlName="type"
                      [class.is-invalid]="isFieldInvalid('type')">
                      <option value="">Seleccionar...</option>
                      <option value="dog">Perro</option>
                      <option value="cat">Gato</option>
                      <option value="bird">Ave</option>
                      <option value="rabbit">Conejo</option>
                      <option value="hamster">Hámster</option>
                      <option value="other">Otro</option>
                    </select>
                    @if (isFieldInvalid('type')) {
                      <div class="invalid-feedback">
                        Seleccione el tipo de mascota
                      </div>
                    }
                  </div>

                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">Raza *</label>
                    <input type="text" class="form-control" formControlName="breed"
                      [class.is-invalid]="isFieldInvalid('breed')">
                    @if (isFieldInvalid('breed')) {
                      <div class="invalid-feedback">
                        La raza es obligatoria
                      </div>
                    }
                  </div>

                  <div class="col-md-6 mb-3">
                    <label class="form-label fw-bold">Género *</label>
                    <select class="form-select" formControlName="gender"
                      [class.is-invalid]="isFieldInvalid('gender')">
                      <option value="">Seleccionar...</option>
                      <option value="male">Macho</option>
                      <option value="female">Hembra</option>
                    </select>
                    @if (isFieldInvalid('gender')) {
                      <div class="invalid-feedback">
                        Seleccione el género
                      </div>
                    }
                  </div>

                  <div class="col-md-4 mb-3">
                    <label class="form-label fw-bold">Fecha de Nacimiento *</label>
                    <input type="date" class="form-control" formControlName="birthDate"
                      [max]="today"
                      [class.is-invalid]="isFieldInvalid('birthDate')">
                    @if (isFieldInvalid('birthDate')) {
                      <div class="invalid-feedback">
                        Fecha de nacimiento requerida
                      </div>
                    }
                  </div>

                  <div class="col-md-4 mb-3">
                    <label class="form-label fw-bold">Color *</label>
                    <input type="text" class="form-control" formControlName="color"
                      [class.is-invalid]="isFieldInvalid('color')">
                    @if (isFieldInvalid('color')) {
                      <div class="invalid-feedback">
                        El color es obligatorio
                      </div>
                    }
                  </div>

                  <div class="col-md-4 mb-3">
                    <label class="form-label fw-bold">Peso (kg) *</label>
                    <input type="number" class="form-control" formControlName="weight"
                      step="0.1" min="0.1"
                      [class.is-invalid]="isFieldInvalid('weight')">
                    @if (isFieldInvalid('weight')) {
                      <div class="invalid-feedback">
                        El peso es obligatorio y debe ser mayor a 0
                      </div>
                    }
                  </div>

                  <div class="col-md-12 mb-3">
                    <label class="form-label">Número de Microchip</label>
                    <input type="text" class="form-control" formControlName="microchipNumber"
                      placeholder="Opcional">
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
                    Registrar Mascota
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
export default class PetRegisterComponent implements OnInit {
  private fb = inject(FormBuilder);
  private petsService = inject(PetsService);
  private ownersService = inject(OwnersService);
  private router = inject(Router);

  owners: Owner[] = [];
  showOwnerForm = false;
  submitting = false;
  today = new Date().toISOString().split('T')[0];

  petForm = this.fb.group({
    name: ['', Validators.required],
    type: ['', Validators.required],
    breed: ['', Validators.required],
    gender: ['', Validators.required],
    birthDate: ['', Validators.required],
    color: ['', Validators.required],
    weight: [0, [Validators.required, Validators.min(0.1)]],
    ownerId: ['', Validators.required],
    microchipNumber: ['']
  });

  ownerForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    zipCode: ['', Validators.required]
  });

  ngOnInit() {
    this.loadOwners();
  }

  loadOwners() {
    this.ownersService.getAllOwners().subscribe(owners => {
      this.owners = owners;
    });
  }

  createOwner() {
    if (this.ownerForm.invalid) {
      this.ownerForm.markAllAsTouched();
      return;
    }

    this.ownersService.createOwner(this.ownerForm.value as any).subscribe(owner => {
      this.owners.push(owner);
      this.petForm.patchValue({ ownerId: owner.id });
      this.showOwnerForm = false;
      this.ownerForm.reset();
    });
  }

  onSubmit() {
    if (this.petForm.invalid) {
      this.petForm.markAllAsTouched();
      return;
    }

    this.submitting = true;

    const formValue = this.petForm.value;
    const petData = {
      ...formValue,
      birthDate: new Date(formValue.birthDate!),
      type: formValue.type as PetType,
      gender: formValue.gender as PetGender,
    };

    this.petsService.createPet(petData as any).subscribe({
      next: () => {
        this.router.navigate(['/intranet/pets']);
      },
      error: () => {
        this.submitting = false;
      }
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.petForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  isOwnerFieldInvalid(fieldName: string): boolean {
    const field = this.ownerForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  goBack() {
    this.router.navigate(['/intranet/pets']);
  }
}
