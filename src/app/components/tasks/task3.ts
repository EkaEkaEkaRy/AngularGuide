import { Component } from "@angular/core";

@Component({
  selector: 'app-task3',
  template: `
  <label>
      <input 
        type="checkbox" 
        [checked]="isServerRunning" 
        (change)="isServerRunning = !isServerRunning" />
  </label>

  @if (isServerRunning) {
    <span>Yes, the server is running</span>
  } @else {
    <span>No, the server is not running</span>
  } `,
})
export class Task3 {
  isServerRunning = true;
}