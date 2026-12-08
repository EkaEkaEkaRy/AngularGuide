import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  imports: [NgOptimizedImage],
  selector: 'app-task11',
  template: `
    <p>Username: {{ username }}</p>
    <p>Preferred Framework:</p>
    <ul>
      <li>
        Static Image:
        <img ngSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6mw6BE4WH8Nwhoh1ecQsnVT335UqkxmANpkiao6NSUA&s=10" alt="Angular logo" height="30" width="30"/>
      </li>
      <li>
        Dynamic Image:
        <img [ngSrc]="logoUrl" [alt]="logoAlt" height="30" width="30" priority/>
      </li>
    </ul>
  `,
})
export class Task11 {
  logoUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6mw6BE4WH8Nwhoh1ecQsnVT335UqkxmANpkiao6NSUA&s=10';
  logoAlt = 'Angular logo';
  username = 'Y/N';
}
