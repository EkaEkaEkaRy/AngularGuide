import { Component } from "@angular/core";

@Component({
  selector: 'app-task4',
  template: `
  @for (user of users; track user.id) {
    <p>{{user.id}}. {{ user.name }}</p>
  }
  `,
})
export class Task4 {
    users = [
        {id: 0, name: 'Sarah'},
        {id: 1, name: 'Amy'},
        {id: 2, name: 'Rachel'},
        {id: 3, name: 'Jessica'},
        {id: 4, name: 'Poornima'},
    ];
}