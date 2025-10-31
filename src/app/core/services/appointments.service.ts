import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay, map } from 'rxjs';
import { Appointment, CreateAppointmentDto, AppointmentSlot } from '../../interfaces/appointment.interface';
import { appointments as mockAppointments } from '../../../../backend';

@Injectable({
  providedIn: 'root'
})
export class AppointmentsService {
  private appointmentsSubject = new BehaviorSubject<Appointment[]>(mockAppointments);
  public appointments$ = this.appointmentsSubject.asObservable();

  // Working hours configuration
  private readonly WORK_START_HOUR = 9;
  private readonly WORK_END_HOUR = 18;
  private readonly SLOT_DURATION = 30; // minutes

  constructor() { }

  getAllAppointments(): Observable<Appointment[]> {
    return of(this.appointmentsSubject.value).pipe(delay(300));
  }

  getAppointmentById(id: string): Observable<Appointment | undefined> {
    const appointment = this.appointmentsSubject.value.find(a => a.id === id);
    return of(appointment).pipe(delay(200));
  }

  getAppointmentsByPetId(petId: string): Observable<Appointment[]> {
    const petAppointments = this.appointmentsSubject.value.filter(a => a.petId === petId);
    return of(petAppointments).pipe(delay(200));
  }

  getAppointmentsByOwnerId(ownerId: string): Observable<Appointment[]> {
    const ownerAppointments = this.appointmentsSubject.value.filter(a => a.ownerId === ownerId);
    return of(ownerAppointments).pipe(delay(200));
  }

  getAppointmentsByDate(date: Date): Observable<Appointment[]> {
    const dateStr = date.toISOString().split('T')[0];
    const dateAppointments = this.appointmentsSubject.value.filter(a => {
      const appointmentDateStr = new Date(a.appointmentDate).toISOString().split('T')[0];
      return appointmentDateStr === dateStr;
    });
    return of(dateAppointments).pipe(delay(200));
  }

  getUpcomingAppointments(ownerId?: string): Observable<Appointment[]> {
    const now = new Date();
    let upcoming = this.appointmentsSubject.value.filter(a => {
      const appointmentDateTime = new Date(a.appointmentDate);
      return appointmentDateTime >= now && a.status !== 'cancelled' && a.status !== 'completed';
    });

    if (ownerId) {
      upcoming = upcoming.filter(a => a.ownerId === ownerId);
    }

    return of(upcoming.sort((a, b) =>
      new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime()
    )).pipe(delay(200));
  }

  createAppointment(appointmentData: CreateAppointmentDto): Observable<Appointment> {
    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      ...appointmentData,
      status: 'scheduled',
      duration: appointmentData.duration || 30,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentAppointments = this.appointmentsSubject.value;
    this.appointmentsSubject.next([...currentAppointments, newAppointment]);

    return of(newAppointment).pipe(delay(300));
  }

  updateAppointment(id: string, appointmentData: Partial<Appointment>): Observable<Appointment | null> {
    const currentAppointments = this.appointmentsSubject.value;
    const index = currentAppointments.findIndex(a => a.id === id);

    if (index === -1) {
      return of(null).pipe(delay(200));
    }

    const updatedAppointment: Appointment = {
      ...currentAppointments[index],
      ...appointmentData,
      updatedAt: new Date()
    };

    const updatedAppointments = [...currentAppointments];
    updatedAppointments[index] = updatedAppointment;
    this.appointmentsSubject.next(updatedAppointments);

    return of(updatedAppointment).pipe(delay(300));
  }

  cancelAppointment(id: string): Observable<Appointment | null> {
    return this.updateAppointment(id, { status: 'cancelled' });
  }

  deleteAppointment(id: string): Observable<boolean> {
    const currentAppointments = this.appointmentsSubject.value;
    const filteredAppointments = currentAppointments.filter(a => a.id !== id);

    if (filteredAppointments.length === currentAppointments.length) {
      return of(false).pipe(delay(200));
    }

    this.appointmentsSubject.next(filteredAppointments);
    return of(true).pipe(delay(300));
  }

  getAvailableSlots(date: Date): Observable<AppointmentSlot[]> {
    return this.getAppointmentsByDate(date).pipe(
      map(appointments => {
        const slots: AppointmentSlot[] = [];
        const dateStr = date.toISOString().split('T')[0];

        for (let hour = this.WORK_START_HOUR; hour < this.WORK_END_HOUR; hour++) {
          for (let minute = 0; minute < 60; minute += this.SLOT_DURATION) {
            const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            const slotDateTime = new Date(`${dateStr}T${timeStr}`);

            // Check if slot is in the past
            if (slotDateTime < new Date()) {
              continue;
            }

            // Check if slot is already taken
            const isBooked = appointments.some(apt =>
              apt.appointmentTime === timeStr && apt.status !== 'cancelled'
            );

            slots.push({
              date: date,
              time: timeStr,
              available: !isBooked
            });
          }
        }

        return slots;
      }),
      delay(200)
    );
  }
}
