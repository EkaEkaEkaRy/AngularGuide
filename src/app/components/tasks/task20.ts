import {Pipe, PipeTransform} from '@angular/core';
import {Component} from '@angular/core';

@Pipe({
  name: 'reverse'
})
export class ReversePipe implements PipeTransform {
  transform(value: string): string {
    let reverse = '';
    for (let i = value.length - 1; i >= 0; i--) {
      reverse += value[i];
    }
    return reverse;
  }
}

@Component({
  selector: 'app-task20',
  template: ` Reverse Pipe: {{ word |  reverse }} `,
  imports: [ReversePipe],
})
export class Task20 {
  word = 'You are a champion';
}
