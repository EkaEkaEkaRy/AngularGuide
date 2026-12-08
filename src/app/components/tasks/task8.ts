import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user',
  template: ` <p>The user's name is {{name()}}</p> `,
})
class User {
    name = input<string>();
}

@Component({
  imports: [User],
  selector: 'app-task8',
  template: ` <app-user name="Y/N"/>`,
})
export class Task8 {
    name = input<string>();
}