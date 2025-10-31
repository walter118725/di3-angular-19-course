import { Pipe, PipeTransform } from '@angular/core';
import { PetType } from '../../interfaces/pet.interface';

@Pipe({
  name: 'petType',
})
export class PetTypePipe implements PipeTransform {
  private typeTranslations: Record<PetType, string> = {
    'dog': 'Perro',
    'cat': 'Gato',
    'bird': 'Ave',
    'rabbit': 'Conejo',
    'hamster': 'Hámster',
    'other': 'Otro'
  };

  transform(type: PetType): string {
    return this.typeTranslations[type] || type;
  }
}
