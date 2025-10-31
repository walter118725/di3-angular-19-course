import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppointmentsService } from '../../../../core/services/appointments.service';
import { PetsService } from '../../../../core/services/pets.service';
import { OwnersService } from '../../../../core/services/owners.service';
import { Appointment } from '../../../../interfaces/appointment.interface';
import { Pet } from '../../../../interfaces/pet.interface';
import { Owner } from '../../../../interfaces/owner.interface';
import { AppointmentStatusPipe } from '../../../../shared/pipes/appointment-status.pipe';
import { AppointmentTypePipe } from '../../../../shared/pipes/appointment-type.pipe';
import { HighlightUpcomingDirective } from '../../../../shared/directives/highlight-upcoming.directive';
import { FormsModule } from '@angular/forms';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  appointments: Appointment[];
}

@Component({
  selector: 'app-appointments-calendar',
  imports: [
    CommonModule,
    RouterLink,
    AppointmentStatusPipe,
    AppointmentTypePipe,
    HighlightUpcomingDirective,
    FormsModule
  ],
  styleUrls: ['./appointments-calendar-styles.css'],
  template: `
    <div class="container-fluid py-4">
      <div class="row mb-4">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <h2>Calendario de Citas</h2>
            <a routerLink="/intranet/appointments/new" class="btn btn-primary">
              <i class="bi bi-plus-circle"></i> Nueva Cita
            </a>
          </div>
        </div>
      </div>

      <div class="row">
        <!-- Calendar -->
        <div class="col-lg-8 mb-4">
          <div class="card shadow-sm">
            <div class="card-header d-flex justify-content-between align-items-center">
              <button class="btn btn-sm btn-outline-secondary" (click)="previousMonth()">
                <i class="bi bi-chevron-left"></i>
              </button>
              <h5 class="mb-0">{{ getMonthYearTitle() }}</h5>
              <button class="btn btn-sm btn-outline-secondary" (click)="nextMonth()">
                <i class="bi bi-chevron-right"></i>
              </button>
            </div>
            <div class="card-body p-0">
              <div class="calendar-grid">
                <!-- Day headers -->
                <div class="calendar-header">Dom</div>
                <div class="calendar-header">Lun</div>
                <div class="calendar-header">Mar</div>
                <div class="calendar-header">Mié</div>
                <div class="calendar-header">Jue</div>
                <div class="calendar-header">Vie</div>
                <div class="calendar-header">Sáb</div>

                <!-- Calendar days -->
                @for (day of calendarDays; track $index) {
                  <div
                    class="calendar-day"
                    [class.other-month]="!day.isCurrentMonth"
                    [class.today]="day.isToday"
                    [class.has-appointments]="day.appointments.length > 0"
                    (click)="selectDate(day.date)"
                    [class.selected]="isSelectedDate(day.date)"
                  >
                    <div class="day-number">{{ day.date.getDate() }}</div>
                    @if (day.appointments.length > 0) {
                      <div class="appointment-count">
                        {{ day.appointments.length }} cita{{ day.appointments.length > 1 ? 's' : '' }}
                      </div>
                    }
                  </div>
                }
              </div>
            </div>
          </div>

          <div class="mt-3">
            <div class="d-flex gap-3 flex-wrap small">
              <div><span class="badge bg-primary"></span> Programada</div>
              <div><span class="badge bg-success"></span> Confirmada</div>
              <div><span class="badge bg-info"></span> En Progreso</div>
              <div><span class="badge bg-secondary"></span> Completada</div>
              <div><span class="badge bg-danger"></span> Cancelada</div>
            </div>
          </div>
        </div>

        <!-- Appointments List for Selected Date -->
        <div class="col-lg-4">
          <div class="card shadow-sm">
            <div class="card-header">
              <h6 class="mb-0">
                Citas - {{ selectedDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) }}
              </h6>
            </div>
            <div class="card-body" style="max-height: 600px; overflow-y: auto;">
              @if (selectedDateAppointments.length === 0) {
                <p class="text-muted text-center py-4">No hay citas para este día</p>
              } @else {
                <div class="list-group list-group-flush">
                  @for (appointment of selectedDateAppointments; track appointment.id) {
                    <div class="list-group-item px-0" [appHighlightUpcoming]="appointment.appointmentDate">
                      <div class="d-flex justify-content-between align-items-start mb-2">
                        <strong>{{ appointment.appointmentTime }}</strong>
                        <span [class]="getStatusBadgeClass(appointment.status)" class="badge-sm">
                          {{ appointment.status | appointmentStatus }}
                        </span>
                      </div>
                      <div class="mb-1">
                        <span class="badge bg-light text-dark">{{ appointment.type | appointmentType }}</span>
                      </div>
                      <div class="small mb-2">
                        @if (getPet(appointment.petId); as pet) {
                          <i class="bi bi-heart-fill text-danger"></i> {{ pet.name }}
                          @if (getOwner(appointment.ownerId); as owner) {
                            <br>
                            <i class="bi bi-person"></i> {{ owner.firstName }} {{ owner.lastName }}
                          }
                        }
                      </div>
                      <div class="small text-muted">{{ appointment.reason }}</div>
                      @if (appointment.notes) {
                        <div class="small text-muted mt-1">
                          <em>{{ appointment.notes }}</em>
                        </div>
                      }
                    </div>
                  }
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .calendar-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 1px;
      background-color: #dee2e6;
      border: 1px solid #dee2e6;
    }

    .calendar-header {
      background-color: #f8f9fa;
      padding: 10px;
      text-align: center;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .calendar-day {
      background-color: white;
      padding: 8px;
      min-height: 80px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .calendar-day:hover {
      background-color: #f8f9fa;
    }

    .calendar-day.other-month {
      background-color: #f8f9fa;
      opacity: 0.6;
    }

    .calendar-day.today {
      background-color: #fff3cd;
      font-weight: bold;
    }

    .calendar-day.selected {
      background-color: #cfe2ff;
      border: 2px solid #0d6efd;
    }

    .calendar-day.has-appointments {
      background-color: #e7f3ff;
    }

    .day-number {
      font-size: 0.875rem;
      margin-bottom: 4px;
    }

    .appointment-count {
      font-size: 0.75rem;
      color: #0d6efd;
      font-weight: 500;
    }

    .badge-sm {
      font-size: 0.7rem;
      padding: 0.25rem 0.5rem;
    }
  `]
})
export default class AppointmentsCalendarComponent implements OnInit {
  private appointmentsService = inject(AppointmentsService);
  private petsService = inject(PetsService);
  private ownersService = inject(OwnersService);

  currentDate = new Date();
  selectedDate = new Date();
  calendarDays: CalendarDay[] = [];
  allAppointments: Appointment[] = [];
  selectedDateAppointments: Appointment[] = [];
  pets: Pet[] = [];
  owners: Owner[] = [];

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.appointmentsService.getAllAppointments().subscribe(appointments => {
      this.allAppointments = appointments;
      this.generateCalendar();
      this.updateSelectedDateAppointments();
    });

    this.petsService.getAllPets().subscribe(pets => {
      this.pets = pets;
    });

    this.ownersService.getAllOwners().subscribe(owners => {
      this.owners = owners;
    });
  }

  generateCalendar() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days: CalendarDay[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      date.setHours(0, 0, 0, 0);

      const dayAppointments = this.allAppointments.filter(apt => {
        const aptDate = new Date(apt.appointmentDate);
        aptDate.setHours(0, 0, 0, 0);
        return aptDate.getTime() === date.getTime();
      });

      days.push({
        date: date,
        isCurrentMonth: date.getMonth() === month,
        isToday: date.getTime() === today.getTime(),
        appointments: dayAppointments
      });
    }

    this.calendarDays = days;
  }

  selectDate(date: Date) {
    this.selectedDate = new Date(date);
    this.updateSelectedDateAppointments();
  }

  updateSelectedDateAppointments() {
    const selected = new Date(this.selectedDate);
    selected.setHours(0, 0, 0, 0);

    this.selectedDateAppointments = this.allAppointments
      .filter(apt => {
        const aptDate = new Date(apt.appointmentDate);
        aptDate.setHours(0, 0, 0, 0);
        return aptDate.getTime() === selected.getTime();
      })
      .sort((a, b) => a.appointmentTime.localeCompare(b.appointmentTime));
  }

  isSelectedDate(date: Date): boolean {
    const d1 = new Date(date);
    const d2 = new Date(this.selectedDate);
    d1.setHours(0, 0, 0, 0);
    d2.setHours(0, 0, 0, 0);
    return d1.getTime() === d2.getTime();
  }

  previousMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
    this.currentDate = new Date(this.currentDate);
    this.generateCalendar();
  }

  nextMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
    this.currentDate = new Date(this.currentDate);
    this.generateCalendar();
  }

  getMonthYearTitle(): string {
    return this.currentDate.toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric'
    });
  }

  getPet(petId: string): Pet | undefined {
    return this.pets.find(p => p.id === petId);
  }

  getOwner(ownerId: string): Owner | undefined {
    return this.owners.find(o => o.id === ownerId);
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
