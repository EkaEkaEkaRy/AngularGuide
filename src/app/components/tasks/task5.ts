import { Component } from "@angular/core";

@Component({
  selector: 'app-task5',
  template: `
  @switch (userRole) {
    @case ('admin') {
      <span>Панель администратора</span>
    }
    @case ('editor') {
      <span>Режим редактирования</span>
    }
    @default {
      <span>Режим просмотра</span>
    }
  }
  `,
})
export class Task5 {
  userRole = 'admin';
}