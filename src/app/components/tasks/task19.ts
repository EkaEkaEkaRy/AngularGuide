import {Component} from '@angular/core';
import {UpperCasePipe, LowerCasePipe, DecimalPipe, DatePipe, CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-task19',
  template: ` 
  <ul>
        <!-- Базовое применение пайпа через вертикальную черту (|) -->
        <li>Сообщение с "uppercase": {{ message1 | uppercase }}</li>
        <li>Сообщение с "lowercase": {{ message2 | lowercase }}</li>
        <!-- Передача параметров в пайп через двоеточие (:) для настройки формата вывода -->
        <li>Число с "decimal": {{ num | number}}</li>
        <li>Дата с "date": {{ birthday | date: 'medium' }}</li>
        <li>Валюта с "currency": {{ cost | currency }}</li>
    </ul>`,
  imports: [UpperCasePipe, LowerCasePipe, DecimalPipe, DatePipe, CurrencyPipe],
})
export class Task19 {
  message1 = "be louder";
  message2 = "DON'T SCREAM AT ME";
  num = 103.1234;
  birthday = new Date(2023, 3, 2);
  cost = 4560.34;
}
