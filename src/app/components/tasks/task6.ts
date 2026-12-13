import { Component } from "@angular/core";

@Component({
  imports: [],
  selector: 'app-task6',
  template: `
    <!-- Круглые скобки (mouseenter) и (mouseleave) подписываются на события наведения курсора -->
    <section (mouseenter)="showSecretMessage()" (mouseleave)="hideSecretMessage()">
      There's a secret message for you, hover to reveal 👀
      @if (message) {
        <!-- Квадратные скобки [src] связывают свойство тега <img> с переменной imageURL из класса -->
        <p><img alt="photo" [src]="imageURL" height="100vh"/></p>
      }
    </section>
  `,
})
export class Task6 {
    imageURL : string = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3bgpD7IvZeASyN7W2RVwEx50-SmrYKJZaKAX0QfvKQg&s=10"
    message = false;

    showSecretMessage() {
      this.message = true;
    }

    hideSecretMessage() {
      this.message = false;
    }
}