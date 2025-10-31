import { Pipe, PipeTransform } from '@angular/core';
import { AppointmentStatus } from '../../interfaces/appointment.interface';

@Pipe({
  name: 'appointmentStatus',
})
export class AppointmentStatusPipe implements PipeTransform {
  private statusTranslations: Record<AppointmentStatus, string> = {
    'scheduled': 'Programada',
    'confirmed': 'Confirmada',
    'in-progress': 'En Progreso',
    'completed': 'Completada',
    'cancelled': 'Cancelada',
    'no-show': 'No Asistió'
  };

  transform(status: AppointmentStatus): string {
    return this.statusTranslations[status] || status;
  }
}
