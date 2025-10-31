import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppointmentsService } from '../../../../core/services/appointments.service';
import { PetsService } from '../../../../core/services/pets.service';
import { OwnersService } from '../../../../core/services/owners.service';
import { AuthService } from '../../../../auth/auth.service';
import { Appointment } from '../../../../interfaces/appointment.interface';
import { Pet } from '../../../../interfaces/pet.interface';
import { AppointmentStatusPipe } from '../../../../shared/pipes/appointment-status.pipe';
import { AppointmentTypePipe } from '../../../../shared/pipes/appointment-type.pipe';
import { RelativeDatePipe } from '../../../../shared/pipes/relative-date.pipe';
import { HighlightUpcomingDirective } from '../../../../shared/directives/highlight-upcoming.directive';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    RouterLink,
    AppointmentStatusPipe,
    AppointmentTypePipe,
    RelativeDatePipe,
    HighlightUpcomingDirective
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export default class Dashboard implements OnInit {
  private appointmentsService = inject(AppointmentsService);
  private petsService = inject(PetsService);
  private ownersService = inject(OwnersService);
  private authService = inject(AuthService);

  currentUser$ = this.authService.currentUser$;

  todayAppointments: Appointment[] = [];
  upcomingAppointments: Appointment[] = [];
  totalPets = 0;
  totalOwners = 0;
  totalAppointments = 0;
  loading = true;

  stats = {
    todayAppointments: 0,
    weekAppointments: 0,
    totalActivePets: 0,
    pendingAppointments: 0
  };

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    // Load today's appointments
    const today = new Date();
    this.appointmentsService.getAppointmentsByDate(today).subscribe(appointments => {
      this.todayAppointments = appointments
        .filter(a => a.status !== 'cancelled')
        .sort((a, b) => a.appointmentTime.localeCompare(b.appointmentTime));
      this.stats.todayAppointments = this.todayAppointments.length;
    });

    // Load upcoming appointments
    this.appointmentsService.getUpcomingAppointments().subscribe(appointments => {
      this.upcomingAppointments = appointments.slice(0, 5);
      this.stats.pendingAppointments = appointments.filter(a => a.status === 'scheduled').length;

      // Calculate week appointments
      const weekFromNow = new Date();
      weekFromNow.setDate(weekFromNow.getDate() + 7);
      this.stats.weekAppointments = appointments.filter(a =>
        new Date(a.appointmentDate) <= weekFromNow
      ).length;
    });

    // Load total counts
    this.petsService.getAllPets().subscribe(pets => {
      this.totalPets = pets.length;
      this.stats.totalActivePets = pets.length;
      this.loading = false;
    });

    this.ownersService.getAllOwners().subscribe(owners => {
      this.totalOwners = owners.length;
    });

    this.appointmentsService.getAllAppointments().subscribe(appointments => {
      this.totalAppointments = appointments.length;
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
