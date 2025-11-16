import { Pipe, PipeTransform } from '@angular/core';
import { AppointmentType } from '../../interfaces/appointment.interface';

@Pipe({
  name: 'appointmentType',
})
export class AppointmentTypePipe implements PipeTransform {
  private typeTranslations: Record<AppointmentType, string> = {
    'consultation': 'Consulta',
    'vaccination': 'Vacunación',
    'surgery': 'Cirugía',
    'checkup': 'Revisión',
    'emergency': 'Emergencia',
    'grooming': 'Estética'
  };

  transform(type: AppointmentType): string {
    return this.typeTranslations[type] || type;
  }
}
