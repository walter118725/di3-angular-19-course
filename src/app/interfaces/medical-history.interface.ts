export type MedicalRecordType = 'consultation' | 'vaccination' | 'surgery' | 'treatment' | 'diagnosis' | 'prescription';

export interface MedicalHistory {
  id: string;
  petId: string;
  appointmentId?: string;
  vetStaffId: string;
  date: Date;
  type: MedicalRecordType;
  diagnosis: string;
  treatment: string;
  prescription?: string;
  notes?: string;
  weight?: number;
  temperature?: number;
  nextVisitDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateMedicalHistoryDto {
  petId: string;
  appointmentId?: string;
  vetStaffId: string;
  date: Date;
  type: MedicalRecordType;
  diagnosis: string;
  treatment: string;
  prescription?: string;
  notes?: string;
  weight?: number;
  temperature?: number;
  nextVisitDate?: Date;
}

export interface Vaccination {
  id: string;
  petId: string;
  vaccineName: string;
  vaccineDate: Date;
  nextDueDate: Date;
  veterinarian: string;
  notes?: string;
}
