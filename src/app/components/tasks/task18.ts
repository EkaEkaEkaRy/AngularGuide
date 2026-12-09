import {Service} from '@angular/core';
import {Component, inject} from '@angular/core';

@Service()
export class CarService {
  cars = ['Sunflower GT', 'Flexus Sport', 'Sprout Mach One'];

  getCars(): string[] {
    return this.cars;
  }

  getCar(id: number) {
    return this.cars[id];
  }
}

@Component({
  selector: 'app-task18',
  template: `<p> {{ carService.getCars().join(', ') }} </p>`,
})
export class Task18 {
  carService = inject(CarService);
}
