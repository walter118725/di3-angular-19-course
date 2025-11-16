import { Pipe, PipeTransform } from '@angular/core';
import { AppointmentStatus } from '../../interfaces/appointment.interface';

@Pipe({
  name: 'statusBadge',
})
export class StatusBadgePipe implements PipeTransform {
  private badgeClasses: Record<AppointmentStatus, string> = {
    'scheduled': 'badge bg-primary',
    'confirmed': 'badge bg-success',
    'in-progress': 'badge bg-info',
    'completed': 'badge bg-secondary',
    'cancelled': 'badge bg-danger',
    'no-show': 'badge bg-warning'
  };

  transform(status: AppointmentStatus): string {
    return this.badgeClasses[status] || 'badge bg-secondary';
  }
}
