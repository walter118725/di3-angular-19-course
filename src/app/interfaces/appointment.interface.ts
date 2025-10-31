export type AppointmentStatus = 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
export type AppointmentType = 'consultation' | 'vaccination' | 'surgery' | 'checkup' | 'emergency' | 'grooming';

export interface Appointment {
  id: string;
  petId: string;
  ownerId: string;
  vetStaffId?: string;
  appointmentDate: Date;
  appointmentTime: string;
  type: AppointmentType;
  status: AppointmentStatus;
  reason: string;
  notes?: string;
  duration: number; // in minutes
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAppointmentDto {
  petId: string;
  ownerId: string;
  appointmentDate: Date;
  appointmentTime: string;
  type: AppointmentType;
  reason: string;
  notes?: string;
  duration?: number;
}

export interface AppointmentSlot {
  date: Date;
  time: string;
  available: boolean;
}
