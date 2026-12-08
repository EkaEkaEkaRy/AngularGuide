import { Component } from "@angular/core";

@Component({
  imports: [],
  selector: 'app-task7',
  template: `
    <section (mouseenter)="showSecretMessage()" (mouseleave)="hideSecretMessage()">
      There's a secret message for you, hover to reveal 👀
      <b>{{ message }}</b>
    </section>
  `,
})
export class Task7 {
    message = '';

    showSecretMessage() {
      this.message = 'Way to go 🚀';
    }

    hideSecretMessage() {
      this.message = '';
    }
}