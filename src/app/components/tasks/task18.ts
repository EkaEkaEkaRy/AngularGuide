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
  template: `<p>Car Listing: {{ display }}</p>`,
})
export class Task18 {
  carService = inject(CarService);
  display = this.carService.getCars().join(' ⭐️ ');
}
