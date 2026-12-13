import { Component } from "@angular/core";

@Component({
  selector: 'app-task4',
  template: `
  @for (user of users; track user.id; let i = $index, isLast = $last) {
    <p>{{i}}: {{ user.name }}</p>
  } @empty {
    <!-- Отобразится автоматически, если массив items пустой -->
    <p>Список пока пуст</p>
  }
  `,
})
export class Task4 {
    users = [
        {id: 1, name: 'Sarah'},
        {id: 2, name: 'Amy'},
        {id: 3, name: 'Rachel'},
    ];
}