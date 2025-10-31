export type PetType = 'dog' | 'cat' | 'bird' | 'rabbit' | 'hamster' | 'other';
export type PetGender = 'male' | 'female';

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  breed: string;
  gender: PetGender;
  birthDate: Date;
  color: string;
  weight: number;
  ownerId: string;
  microchipNumber?: string;
  photo?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePetDto {
  name: string;
  type: PetType;
  breed: string;
  gender: PetGender;
  birthDate: Date;
  color: string;
  weight: number;
  ownerId: string;
  microchipNumber?: string;
  photo?: string;
}
