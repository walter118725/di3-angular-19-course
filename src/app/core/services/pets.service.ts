import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { Pet, CreatePetDto } from '../../interfaces/pet.interface';
import { pets as mockPets } from '../../../../backend';

@Injectable({
  providedIn: 'root'
})
export class PetsService {
  private petsSubject = new BehaviorSubject<Pet[]>(mockPets);
  public pets$ = this.petsSubject.asObservable();

  constructor() { }

  getAllPets(): Observable<Pet[]> {
    return of(this.petsSubject.value).pipe(delay(300));
  }

  getPetById(id: string): Observable<Pet | undefined> {
    const pet = this.petsSubject.value.find(p => p.id === id);
    return of(pet).pipe(delay(200));
  }

  getPetsByOwnerId(ownerId: string): Observable<Pet[]> {
    const ownerPets = this.petsSubject.value.filter(p => p.ownerId === ownerId);
    return of(ownerPets).pipe(delay(200));
  }

  createPet(petData: CreatePetDto): Observable<Pet> {
    const newPet: Pet = {
      id: `pet-${Date.now()}`,
      ...petData,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentPets = this.petsSubject.value;
    this.petsSubject.next([...currentPets, newPet]);

    return of(newPet).pipe(delay(300));
  }

  updatePet(id: string, petData: Partial<Pet>): Observable<Pet | null> {
    const currentPets = this.petsSubject.value;
    const index = currentPets.findIndex(p => p.id === id);

    if (index === -1) {
      return of(null).pipe(delay(200));
    }

    const updatedPet: Pet = {
      ...currentPets[index],
      ...petData,
      updatedAt: new Date()
    };

    const updatedPets = [...currentPets];
    updatedPets[index] = updatedPet;
    this.petsSubject.next(updatedPets);

    return of(updatedPet).pipe(delay(300));
  }

  deletePet(id: string): Observable<boolean> {
    const currentPets = this.petsSubject.value;
    const filteredPets = currentPets.filter(p => p.id !== id);

    if (filteredPets.length === currentPets.length) {
      return of(false).pipe(delay(200));
    }

    this.petsSubject.next(filteredPets);
    return of(true).pipe(delay(300));
  }

  searchPets(query: string): Observable<Pet[]> {
    const lowerQuery = query.toLowerCase();
    const filtered = this.petsSubject.value.filter(pet =>
      pet.name.toLowerCase().includes(lowerQuery) ||
      pet.breed.toLowerCase().includes(lowerQuery) ||
      pet.type.toLowerCase().includes(lowerQuery)
    );
    return of(filtered).pipe(delay(200));
  }
}
