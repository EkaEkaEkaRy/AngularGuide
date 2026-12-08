import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: ` <div>Home Page</div> `,
})
class Task12Home {}

@Component({
  selector: 'app-user',
  standalone: true,
  template: ` <div>Username: {{ username }}</div> `,
})
class Task12User {
  username = 'Y/N';
}

@Component({
  selector: 'app-task12',
  standalone: true,
  imports: [Task12Home, Task12User],
  template: `
    <nav>
      <span 
        (click)="activePage.set('home')" 
        [style.color]="activePage() === 'home' ? 'purple' : 'black'"
        style="cursor: pointer; text-decoration: underline;">
        Home
      </span>
      |
      <span 
        (click)="activePage.set('user')" 
        [style.color]="activePage() === 'user' ? 'purple' : 'black'"
        style="cursor: pointer; text-decoration: underline;">
        User
      </span>
    </nav>

    @if (activePage() === 'home') {
      <app-home />
    } @else if (activePage() === 'user') {
      <app-user />
    }
  `,
})
export class Task12 {
  activePage = signal<'home' | 'user'>('home');
}
