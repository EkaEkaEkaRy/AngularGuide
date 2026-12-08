import { Component } from "@angular/core";

@Component({
  selector: 'app-user',
  template: ` Username: {{ username }} `,
})
export class User {
  username = 'Y/N';
}

@Component({
  selector: 'app-task2',
  template: ` <section><app-user /></section> `,
  imports: [User],
})
export class Task2 {}
