import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { Owner, CreateOwnerDto } from '../../interfaces/owner.interface';
import { owners as mockOwners } from '../../../../backend';

@Injectable({
  providedIn: 'root'
})
export class OwnersService {
  private ownersSubject = new BehaviorSubject<Owner[]>(mockOwners);
  public owners$ = this.ownersSubject.asObservable();

  constructor() { }

  getAllOwners(): Observable<Owner[]> {
    return of(this.ownersSubject.value).pipe(delay(300));
  }

  getOwnerById(id: string): Observable<Owner | undefined> {
    const owner = this.ownersSubject.value.find(o => o.id === id);
    return of(owner).pipe(delay(200));
  }

  getOwnerByEmail(email: string): Observable<Owner | undefined> {
    const owner = this.ownersSubject.value.find(o => o.email === email);
    return of(owner).pipe(delay(200));
  }

  createOwner(ownerData: CreateOwnerDto): Observable<Owner> {
    const newOwner: Owner = {
      id: `owner-${Date.now()}`,
      ...ownerData,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentOwners = this.ownersSubject.value;
    this.ownersSubject.next([...currentOwners, newOwner]);

    return of(newOwner).pipe(delay(300));
  }

  updateOwner(id: string, ownerData: Partial<Owner>): Observable<Owner | null> {
    const currentOwners = this.ownersSubject.value;
    const index = currentOwners.findIndex(o => o.id === id);

    if (index === -1) {
      return of(null).pipe(delay(200));
    }

    const updatedOwner: Owner = {
      ...currentOwners[index],
      ...ownerData,
      updatedAt: new Date()
    };

    const updatedOwners = [...currentOwners];
    updatedOwners[index] = updatedOwner;
    this.ownersSubject.next(updatedOwners);

    return of(updatedOwner).pipe(delay(300));
  }

  deleteOwner(id: string): Observable<boolean> {
    const currentOwners = this.ownersSubject.value;
    const filteredOwners = currentOwners.filter(o => o.id !== id);

    if (filteredOwners.length === currentOwners.length) {
      return of(false).pipe(delay(200));
    }

    this.ownersSubject.next(filteredOwners);
    return of(true).pipe(delay(300));
  }

  searchOwners(query: string): Observable<Owner[]> {
    const lowerQuery = query.toLowerCase();
    const filtered = this.ownersSubject.value.filter(owner =>
      owner.firstName.toLowerCase().includes(lowerQuery) ||
      owner.lastName.toLowerCase().includes(lowerQuery) ||
      owner.email.toLowerCase().includes(lowerQuery) ||
      owner.phone.includes(query)
    );
    return of(filtered).pipe(delay(200));
  }
}
