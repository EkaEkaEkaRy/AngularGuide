import { Component } from "@angular/core";

@Component({
  selector: 'app-user',
  template: ` 
  <ng-content></ng-content>
  Username: {{ username }} `,
})
export class User {
  username = 'Y/N';
}

@Component({
  selector: 'app-task2',
  // Всё, что написано внутри тега <app-user>,
  // будет спроецировано на место <ng-content> в дочернем компоненте
  template: ` <app-user><h2>Welcome!</h2></app-user> 
  `,
  imports: [User],
})
export class Task2 {}
