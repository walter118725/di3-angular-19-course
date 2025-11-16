import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { MedicalHistory, CreateMedicalHistoryDto } from '../../interfaces/medical-history.interface';
import { medicalHistories as mockMedicalHistories } from '../../../../backend';

@Injectable({
  providedIn: 'root'
})
export class MedicalHistoryService {
  private medicalHistoriesSubject = new BehaviorSubject<MedicalHistory[]>(mockMedicalHistories);
  public medicalHistories$ = this.medicalHistoriesSubject.asObservable();

  constructor() { }

  getAllMedicalHistories(): Observable<MedicalHistory[]> {
    return of(this.medicalHistoriesSubject.value).pipe(delay(300));
  }

  getMedicalHistoryById(id: string): Observable<MedicalHistory | undefined> {
    const history = this.medicalHistoriesSubject.value.find(h => h.id === id);
    return of(history).pipe(delay(200));
  }

  getMedicalHistoriesByPetId(petId: string): Observable<MedicalHistory[]> {
    const petHistories = this.medicalHistoriesSubject.value
      .filter(h => h.petId === petId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return of(petHistories).pipe(delay(200));
  }

  getMedicalHistoriesByAppointmentId(appointmentId: string): Observable<MedicalHistory[]> {
    const appointmentHistories = this.medicalHistoriesSubject.value
      .filter(h => h.appointmentId === appointmentId);

    return of(appointmentHistories).pipe(delay(200));
  }

  getLatestMedicalHistory(petId: string): Observable<MedicalHistory | undefined> {
    const petHistories = this.medicalHistoriesSubject.value
      .filter(h => h.petId === petId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return of(petHistories[0]).pipe(delay(200));
  }

  createMedicalHistory(historyData: CreateMedicalHistoryDto): Observable<MedicalHistory> {
    const newHistory: MedicalHistory = {
      id: `mh-${Date.now()}`,
      ...historyData,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentHistories = this.medicalHistoriesSubject.value;
    this.medicalHistoriesSubject.next([...currentHistories, newHistory]);

    return of(newHistory).pipe(delay(300));
  }

  updateMedicalHistory(id: string, historyData: Partial<MedicalHistory>): Observable<MedicalHistory | null> {
    const currentHistories = this.medicalHistoriesSubject.value;
    const index = currentHistories.findIndex(h => h.id === id);

    if (index === -1) {
      return of(null).pipe(delay(200));
    }

    const updatedHistory: MedicalHistory = {
      ...currentHistories[index],
      ...historyData,
      updatedAt: new Date()
    };

    const updatedHistories = [...currentHistories];
    updatedHistories[index] = updatedHistory;
    this.medicalHistoriesSubject.next(updatedHistories);

    return of(updatedHistory).pipe(delay(300));
  }

  deleteMedicalHistory(id: string): Observable<boolean> {
    const currentHistories = this.medicalHistoriesSubject.value;
    const filteredHistories = currentHistories.filter(h => h.id !== id);

    if (filteredHistories.length === currentHistories.length) {
      return of(false).pipe(delay(200));
    }

    this.medicalHistoriesSubject.next(filteredHistories);
    return of(true).pipe(delay(300));
  }
}
